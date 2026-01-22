export const environmentPATH = {

    prefGet         : "/pref/get/"
,   prefPut         : "/pref/put/"
,   prefSearch      : "/pref/search/"
,   prefCreate      : "/pref/create/"
,   prefRead        : "/pref/read/"
,   prefDelete      : "/pref/delete/"
,   prefUpdate      : "/pref/update/"
,   prefGraphql     : "/graphql/"

,   stockList       : "/stock/list"
,   stockCreate     : "/stock/create"
,   stockCreateCheck: "/stock/createCheck"
,   stockDelete     : "/stock/delete?stockID={stockID}"
,   stockTypeList   : "/stockType/list"
,   prodSiteList    : "/prodSite/list"
,   okeiList        : "/okei/list" 
,   plantList       : "/plant/list" 
,   grpCompList     : "/grpComp/list"
,   userName        : "/user/list/{username}"
,   loadUser        : "/user/load/{userID}"
,   acceptanceClassList : "/acceptanceClass/list/"
,   savedListComponentList : "/savedList/list/compName/{userID}/accelerate"

,   getMessage : "/message/get"

,   rootMenu : "/menu/root/{userID}"

,   slGetModuleList       : "/sl/moduleList/{userID}"
,   slGetModuleListSize   : "/sl/moduleListSize/{userID}"
,   slSetModuleList       : "/sl/moduleList/{userID}"
,   slDeleteModule        : "/sl/module?{IDList}"

,   aggregateGetComponentSearchCondition        : "/aggregate/asucomponent/searchCondition/{userID}"
,   aggregateGetComponentSearch                 : "/aggregate/asucomponent/search/{userID}"
,   aggregateGetComponentFoundList              : "/aggregate/asucomponent/list/found/{userID}"
,   aggregateGetComponentFoundClearSelected     : "/aggregate/asucomponent/list/found/selected/{userID}"
,   aggregateGetComponentFoundClearNotSelected  : "/aggregate/asucomponent/list/found/notselected/{userID}"
,   aggregateGetModuleFoundList                 : "/aggregate/asumodule/list/found/{userID}"
,   aggregateGetCompNamesInSavedListsList       : "/aggregate/savedList/compName/list/{userID}"
        
};
