```bash
## run w/ ts-node:
npx ts-node express.ts

## express
npm install express
npm install --save-dev @types/express @types/node

## install k6
sudo rm /usr/share/keyrings/k6-archive-keyring.gpg
curl -fsSL https://dl.k6.io/key.gpg | gpg --dearmor | sudo tee /usr/share/keyrings/k6-archive-keyring.gpg > /dev/null
echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list

sudo apt-get install k6

## k6 type definitions for VSCode/other intellisense:
npm install --save-dev @types/k6

## run k6 test:
k6 run --vus 10 --duration 30s k6-test.js


```