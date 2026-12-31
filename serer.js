name: Bot Runner 24/7

on:
  push:
    branches: [ main ]
  schedule:
    - cron: '0 */6 * * *' # سيعيد تشغيل نفسه كل 6 ساعات تلقائياً لضمان الاستمرار
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Use Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: node server.js
        env:
          TOKEN: ${{ 8414741323:AAG5k7A40TePcN3I7IW-swfpiLFc2AZL6W8 }}

