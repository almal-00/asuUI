export class AsuUser {
    
    constructor ( public id            : number
                , public username      : string
                , public samaccountname: string
                , public valid         : boolean
                , public pass          : string
                , public firstname     : string
                , public surname       : string
                , public secondname    : string
                , public tcr           : number
                , public oficialName   : string
                ) {}
        
}
