const fs = require("fs");

let id = 90011234;
let pwd = "Heal@321";

function openLogin(){

    function decode(obj){
        let arr = new Uint8Array(Object.values(obj));
        return new TextDecoder().decode(arr);
    }

    function searchUser(i){
        let raw = fs.readFileSync("hospital.json","utf8");
        let list = JSON.parse(raw || "[]");

        for(let x of list){
            if(x.id===i){
                return x;
            }
        }
        return null;
    }

    let found = searchUser(id);

    if(!found){
        console.log("no user");
        return;
    }

    let real = decode(found.pass);

    if(real===pwd){
        console.log("access granted");
    }
    else{
        console.log("wrong login");
    }
}

openLogin();
