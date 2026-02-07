const fs = require("fs");

let user = {
    id: 90011234,
    name: "Rahul",
    type: "doctor",
    dept: "ortho",
    phone: "9876543210",
    email: "rahul@hospital.com",
    address: "chennai"
};

let password = "Heal@321";

function admitUser(obj){

    let record = {};

    function check(v,field){
        if(v==null || v===""){
            console.log(field,"missing");
            return null;
        }
        return v;
    }

    function nameLogic(){
        let v = check(obj.name,"name");
        if(v && /^[A-Za-z\s]+$/.test(v)) return v;
        console.log("wrong name");
        return null;
    }

    function idLogic(){
        let v = check(obj.id,"id");
        if(v && /^\d{8}$/.test(v)) return Number(v);
        console.log("wrong id");
        return null;
    }

    function typeLogic(){
        let v = check(obj.type,"type");
        if(v && ["doctor","nurse","admin"].includes(v.toLowerCase()))
            return v;
        console.log("wrong type");
        return null;
    }

    function deptLogic(){
        let v = check(obj.dept,"department");
        return v;
    }

    function phoneLogic(){
        let v = check(obj.phone,"phone");
        if(v && /^\d{10}$/.test(v)) return Number(v);
        console.log("wrong phone");
        return null;
    }

    function emailLogic(){
        let v = check(obj.email,"email");
        if(v && /\S+@\S+\.\S+/.test(v)) return v;
        console.log("wrong email");
        return null;
    }

    function addressLogic(){
        let v = check(obj.address,"address");
        return v;
    }

    // assembling object step by step (your style)
    record.id = idLogic();
    record.name = nameLogic();
    record.type = typeLogic();
    record.dept = deptLogic();
    record.phone = phoneLogic();
    record.email = emailLogic();
    record.address = addressLogic();

    // password encoding (same method but written differently)
    function makePwd(p){
        const enc = new TextEncoder().encode(p);
        record.pass = enc;
        const dec = new TextDecoder().decode(enc);
        console.log("password generated:",dec);
    }

    // file write logic
    function pushData(){
        const file = "hospital.json";

        if(!fs.existsSync(file)){
            fs.writeFileSync(file,"[]");
        }

        let old = fs.readFileSync(file,"utf8");
        let arr = JSON.parse(old || "[]");

        arr[arr.length] = record;

        fs.writeFileSync(file,JSON.stringify(arr,null,2));

        console.log("hospital user stored");
    }

    if(
        record.id &&
        record.name &&
        record.type &&
        record.phone &&
        record.email
    ){
        makePwd(password);
        pushData();
    }
    else{
        console.log("data not valid");
    }
}

admitUser(user);
