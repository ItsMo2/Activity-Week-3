import fs from "fs" ;
export function readfileSyncway(file) {
    return fs.readFileSync(file,"utf8")
}
export function readfileAsyncway (file,callback){
    fs.readFile(file,"utf8", (err,data) =>{
        if(err) throw err
        callback (data)
    });

}