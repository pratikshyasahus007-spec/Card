//Import nd export are ES6+ modules feature that let you share code between js files

//Import: It gets imported from other module.
//Eport: It gets Exported for other modules.

//Two types:
    //1.Default import/export.
    //2.named import/export.

//Default:
    //1. One value for one file.
    //2. Any name you can give while imprting.
    //3. No {} needed.
    //4. Ex: export default greet;
    //5. Ex: Import any from "./filename.js";
    
//Named:
    //1. Modulevalues for one file.
    //2. Exact name while importing.
    //3. Needed {}
    //4. Ex: export {greet, hello};
    //5. Ex: import {greet, hello} from "./filename.js";


export default function ageCalcultor(b_year){
    // return 2026 - b_year;
    let curr_year = new Date().getFullYear();
    return curr_year - b_year;

}    


