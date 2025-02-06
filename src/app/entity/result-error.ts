export class ResultError {
    constructor ( private message : string, private argList : string[] ) {}
    
    public getMessage() : string   { return this.message; }
    public getArgList() : string[] { return this.argList; }
}
