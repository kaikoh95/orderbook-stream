#!/usr/bin/env node

const { Command } = require('commander');
const WebSocket = require('ws');
const chalk = require('chalk');

const program = new Command();

program
  .name('orderbook-stream')
  .description('Stream live orderbook L2 data from crypto exchanges')
  .version('1.0.0');

program
  .command('stream <exchange> <pair>')
  .description('Stream orderbook data')
  .option('-j, --json', 'Output as JSON lines')
  .option('-d, --depth <number>', 'Orderbook depth', '10')
  .action((exchange, pair, options) => {
    if (exchange.toLowerCase() !== 'binance') {
      console.error(chalk.red('Error: Only Binance is supported in this POC'));
      process.exit(1);
    }

    const symbol = pair.toUpperCase().replace('/', '');
    const depth = parseInt(options.depth);
    
    const wsUrl = `wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@depth${depth}`;
    
    console.log(chalk.blue(`Connecting to ${exchange} ${pair}...`));
    
    const ws = new WebSocket(wsUrl);
    
    ws.on('open', () => {
      console.log(chalk.green('✓ Connected\n'));
    });
    
    ws.on('message', (data) => {
      const orderbook = JSON.parse(data);
      
      if (options.json) {
        console.log(JSON.stringify({
          timestamp: Date.now(),
          exchange: 'binance',
          pair,
          bids: orderbook.bids?.slice(0, 5) || [],
          asks: orderbook.asks?.slice(0, 5) || []
        }));
      } else {
        const bids = orderbook.bids?.slice(0, 5) || [];
        const asks = orderbook.asks?.slice(0, 5) || [];
        
        if (bids.length && asks.length) {
          const spread = (parseFloat(asks[0][0]) - parseFloat(bids[0][0])).toFixed(2);
          const spreadPct = ((spread / parseFloat(bids[0][0])) * 100).toFixed(4);
          
          console.clear();
          console.log(chalk.bold(`${exchange.toUpperCase()} ${pair} | ${new Date().toLocaleTimeString()}`));
          console.log(chalk.gray('─'.repeat(60)));
          console.log(chalk.green.bold('BIDS:'));
          bids.forEach(([price, qty]) => {
            console.log(chalk.green(`  ${parseFloat(price).toFixed(2).padStart(12)} × ${parseFloat(qty).toFixed(6)}`));
          });
          console.log(chalk.gray('─'.repeat(60)));
          console.log(chalk.yellow(`  SPREAD: ${spread} (${spreadPct}%)`));
          console.log(chalk.gray('─'.repeat(60)));
          console.log(chalk.red.bold('ASKS:'));
          asks.forEach(([price, qty]) => {
            console.log(chalk.red(`  ${parseFloat(price).toFixed(2).padStart(12)} × ${parseFloat(qty).toFixed(6)}`));
          });
        }
      }
    });
    
    ws.on('error', (err) => {
      console.error(chalk.red('WebSocket error:'), err.message);
      process.exit(1);
    });
    
    ws.on('close', () => {
      console.log(chalk.yellow('\nConnection closed'));
      process.exit(0);
    });
    
    process.on('SIGINT', () => {
      console.log(chalk.yellow('\n\nClosing connection...'));
      ws.close();
    });
  });

program.parse();
