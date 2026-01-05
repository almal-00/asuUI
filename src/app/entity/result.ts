import { ResultError } from "./result-error"

export class Result {
    
    objectList : any[] = []
    warningList : string[] = []
    errorList : ResultError [] = []
}
