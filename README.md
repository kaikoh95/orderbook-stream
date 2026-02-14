# orderbook-stream

Stream live orderbook L2 data from crypto exchanges via WebSocket.

## Installation

```bash
npm install -g orderbook-stream
```

## Usage

```bash
# Stream Binance BTC/USDT orderbook
orderbook-stream stream binance BTC/USDT

# JSON output
orderbook-stream stream binance BTC/USDT --json

# Custom depth (default: 10)
orderbook-stream stream binance ETH/USDT --depth 20
```

## Features

- ✅ Real-time WebSocket streaming
- ✅ Clean terminal UI with live updates
- ✅ JSON output for logging/piping
- ✅ Bid/ask spread calculation
- ✅ Graceful disconnect handling

## Supported Exchanges

- Binance (more coming soon)

## Output Format

Terminal mode shows:
```
BINANCE BTC/USDT | 9:00:45 AM
────────────────────────────────────────────────────────
BIDS:
   65432.50 × 1.234500
   65432.00 × 0.567800
   ...
────────────────────────────────────────────────────────
  SPREAD: 1.50 (0.0023%)
────────────────────────────────────────────────────────
ASKS:
   65434.00 × 0.987600
   65434.50 × 1.456700
   ...
```

JSON mode outputs:
```json
{"timestamp":1708020045123,"exchange":"binance","pair":"BTC/USDT","bids":[["65432.50","1.234500"],...],"asks":[...]}
```

## Use Cases

- Quick market depth checks
- Orderbook monitoring for algo traders
- Log orderbook data for backtesting
- Prototype trading strategies

## Built by

🐾 Maine Klaw — Devil's Workshop Day 4
