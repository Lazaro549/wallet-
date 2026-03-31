# Lazaro Wallet

Phantom-style Web3 wallet built with React + Vite + Tailwind CSS.

## Features

- Lock screen with password
- Dashboard with total balance and daily change
- Token list with prices and changes
- Transaction history
- Send tokens modal
- Receive modal with address and QR code

## Tech Stack

- React 19
- Vite
- Tailwind CSS 3

## Installation

```bash
npm install
npm run dev
```

## Demo Access

Password: `1234`

## Structure

```
src/
├── components/
│   ├── Lock.jsx          # Lock screen
│   ├── Dashboard.jsx     # Main view
│   ├── Tokens.jsx        # Token list
│   ├── Activity.jsx      # Transaction history
│   ├── SendModal.jsx     # Send modal
│   └── ReceiveModal.jsx  # Receive modal
├── App.jsx
├── main.jsx
└── index.css
```
