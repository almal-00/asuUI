export class AsuEntityInSavedList {

    constructor ( public  id                : number
                , public  entityType        : string    // тип сущности
                , public  savedListID       : number    // принадлежность списку
                , public  quan              : number    // количество
                , public  iorder            : number    // порядковый номер
                , public  entityID          : number    // идентигфикатор сущности
                , public  prodSiteIDListMM  : number[]  // список участков, на которые отслеживается отстрел изделий
                , public  prodSiteInfoListMM: boolean[] // список значений для участков, на которые отслеживается отстрел изделий, показывающих, был ли отстрел изделия на участок
                , public  dateIntervalMM    : number[]  // временнОй интервал, на котором отлсеживается отстрел изделий на участки
                ) {}

}


