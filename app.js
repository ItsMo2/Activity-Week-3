import chalk from "chalk";
import {readfileSyncway,readfileAsyncway} from './reader.js';

console.log(chalk.blue("Sync. reading is starting"))
const data = readfileSyncway("hello.txt")
console.log(chalk.green(data))
console.log(chalk.blue("Sync. Operation has finished"))

console.log(chalk.red("Async is starting"))
readfileAsyncway("hello.txt", (data) =>{
    console.log(chalk.yellow(data))
    console.log(chalk.red("Async has finished"))
})