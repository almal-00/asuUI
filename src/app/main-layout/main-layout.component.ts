import { Component, OnInit, ElementRef, inject } from '@angular/core';
import { trigger, state, style, transition, animate, query, animateChild, group, keyframes } from '@angular/animations'; // all https://angular.dev/guide/animations#animations-api-summary

import { MenuMainLeftComponent }            from '../menu-main-left/menu-main-left.component';
import { MenuMainLeftManageComponent }      from '../menu-main-left-manage/menu-main-left-manage.component';
import { MenuMainRightComponent }           from '../menu-main-right/menu-main-right.component';
import { MenuMainRightManageComponent }     from '../menu-main-right-manage/menu-main-right-manage.component';
import { MenuMainTopComponent }             from '../menu-main-top/menu-main-top.component';
import { MenuMainTopManageComponent }       from '../menu-main-top-manage/menu-main-top-manage.component';
import { MenuMainBottomComponent }          from '../menu-main-bottom/menu-main-bottom.component';
import { MenuMainBottomManageComponent }    from '../menu-main-bottom-manage/menu-main-bottom-manage.component';
import { MainArreaComponent }               from '../main-arrea/main-arrea.component';

@Component ( {
                selector    : 'app-main-layout'
              , standalone  : true
              , imports     : [ MenuMainLeftManageComponent,   MenuMainLeftComponent
                              , MenuMainRightManageComponent,  MenuMainRightComponent
                              , MenuMainTopManageComponent,    MenuMainTopComponent
                              , MenuMainBottomManageComponent, MenuMainBottomComponent
                              , MainArreaComponent
                              ]
              , animations  : [ trigger ( 'routeAnimations'
                                       , [ transition ( 'HomePage <=> AboutPage'
                                                       , [ style ( { position: 'relative' } )
                                                         , query ( ':enter, :leave'
                                                                 , [ style ( { position: 'absolute'
                                                                             , top: 0
                                                                             , left: 0
                                                                             , width: '100%'
                                                                             }
                                                                           )
                                                                   ]
                                                                 )
                                                         , query ( ':enter', [ style ( { left: '-100%' } ) ] )
                                                         , query ( ':leave', animateChild() )
                                                         , group ( [ query ( ':leave'
                                                                           , [ animate ( '300ms ease-out'
                                                                                       , style({ left: '100%' })
                                                                                       )
                                                                             ]
                                                                           )
                                                                   , query ( ':enter'
                                                                           , [ animate ('300ms ease-out'
                                                                                      , style ( { left: '0%' })
                                                                                      )
                                                                            ]
                                                                           )
                                                                   ]
                                                                 )
                                                         , query ( ':enter', animateChild() )
                                                         ,
                                                         ]
                                                       )
                                          /*
                                          , transition ( '* <=> FilterPage'
                                                       , [ style ( { position: 'relative' })
                                                        , query ( ':enter, :leave'
                                                                 , [ style ( { position: 'absolute'
                                                                             , top: 0
                                                                             , left: 0
                                                                            , width: '100%'
                                                                             }
                                                                          )
                                                                  ]
                                                                 )
                                                         , query ( ':enter'
                                                                 , [ style ( { left: '-100%' } ) ]
                                                                 )
                                                         , query ( ':leave', animateChild() )
                                                         , group ( [ query (':leave'
                                                                           , [ animate('200ms ease-out', style({ left: '100%' })) ]
                                                                          )
                                                                   , query ( ':enter'
                                                                          , [ animate('300ms ease-out', style({ left: '0%' })) ]
                                                                           )
                                                                   ]
                                                                )
                                                        , query ( ':enter', animateChild() )
                                                         ,
                                                         ]
                                                       )
                                          */
                                          ]
                                       )
                              , trigger ( 'slideInOutMenuLeft'
                                       , [ state ( 'inMenuLeft' , style({transform: 'translate3d(0     , 0, 0)'}) )
                                         , state ( 'outMenuLeft', style({transform: 'translate3d(-500px, 0, 0)'}) )
                                         , transition ( 'inMenuLeft => outMenuLeft'
                                                    , animate ( '400ms'
                                                             , keyframes ( [
                                                                            style({ left: '0px'   , offset: 0   })
                                                                          , style({ left: '-250px', offset: 0.5 })
                                                                          , style({ left: '-500px', offset: 1   })
                                                                          ]
                                                                         )
                                                             )
                                                    )
                                         , transition ( 'outMenuLeft => inMenuLeft'
                                                    , animate ( '400ms ease-in-out' )
                                                    )
                                         , transition ( 'outArreaLeft => inArreaLeft'
                                                    , animate ( '400ms'
                                                              , keyframes ( [
                                                                            style({ left: '0px'   , offset: 0   })
                                                                          , style({ left: '250px', offset: 0.5 })
                                                                          , style({ left: '500px', offset: 1   })
                                                                          ]
                                                                         )
                                                              )
                                                    )
                                         , transition ( 'inArreaLeft => outArreaLeft'
                                                    , animate ( '400ms'
                                                             , keyframes ( [
                                                                            style({ left: '500px'   , offset: 0   })
                                                                          , style({ left: '250px', offset: 0.5 })
                                                                          , style({ left: '0px', offset: 1   })
                                                                          ]
                                                                         )
                                                             )
                                                    )
                                         ]
                                       )
                              , trigger ( 'slideInOutMenuRight'
                                       , [ state ( 'inMenuRight' , style ( {transform: 'translate3d(0, 0, 0)'}) )
                                         , state ( 'outMenuRight', style ( {transform: 'translate3d(500px, 0, 0)'}) )
                                         , transition ( 'inMenuRight  => outMenuRight'
                                                    , animate ( '400ms'
                                                              , keyframes ( [
                                                                            style({ right: '0px'   , offset: 0   })
                                                                          , style({ right: '-250px', offset: 0.5 })
                                                                          , style({ right: '-500px', offset: 1   })
                                                                          ]
                                                                         )
                                                             )
                                                    )
                                         , transition ( 'outMenuRight => inMenuRight', animate('400ms ease-in-out'))
                                         , transition ( 'inArreaRight => outArreaRight'
                                                    , animate ( '400ms'
                                                             , keyframes ( [
                                                                            style({ right: '0px'   , offset: 0   })
                                                                          , style({ right: '-250px', offset: 0.5 })
                                                                          , style({ right: '-500px', offset: 1   })
                                                                          ]
                                                                         )
                                                             )
                                                    )
                                         , transition ( 'outArreaRight => inArreaRight'
                                                    , animate ( '400ms'
                                                             , keyframes ( [
                                                                            style({ right: '-500px'   , offset: 0   })
                                                                          , style({ right: '-250px', offset: 0.5 })
                                                                          , style({ right: '0px', offset: 1   })
                                                                          ]
                                                                         )
                                                             )
                                                    )
                                         ]
                                      )
                              ]
              , templateUrl: './main-layout.component.html'
              , styleUrl: './main-layout.component.css'
              }
            )
export class MainLayoutComponent implements OnInit {
        
    menuWidth   : number = 500;
    menuHeight  : number = 70;
    
    menuLeftState   : string = ""
    menuLeftLeft    : string = ""
    menuLeftWidth   : string = ""
    menuLeftTop     : string = ""
    menuLeftBottom  : string = ""
   
    menuRightState  : string = ""
    menuRightRight  : string = ""
    menuRightWidth  : string = ""
    menuRightTop    : string = ""
    menuRightBottom : string = ""
    
    menuTopLeftState    : string = ""
    menuTopRightState   : string = ""
    menuTopLeft         : string = ""
    menuTopRight        : string = ""
    menuTopTop          : string = ""
    menuTopHeight       : string = ""
    
    menuBottomLeft   : string = ""
    menuBottomRight  : string = ""
    menuBottomBottom : string = ""
    menuBottomHeight : string = ""
    
    mainArreaLeftState  : string = ""
    mainArreaRightState : string = ""
    mainArreaLeft       : string = ""
    mainArreaTop        : string = ""
    mainArreaRight      : string = ""
    mainArreaBottom     : string = ""
    
    elementRef : ElementRef = inject(ElementRef)
    
    constructor ( )  {
    }
    
    ngOnInit(): void {
        
        this.elementRef.nativeElement.style.setProperty ("--leftPosition", (this.menuWidth - 10) + "px" );
        
        this.menuLeftState   = "inMenuLeft"
        this.menuLeftLeft    = "0px"
        this.menuLeftWidth   = this.menuWidth + "px"
        this.menuLeftTop     = "0px"
        this.menuLeftBottom  = "0px"

        this.menuRightState  = "inMenuRight"
        this.menuRightRight  = "0px"
        this.menuRightWidth  = this.menuWidth + "px"
        this.menuRightTop    = "0px"
        this.menuRightBottom = "0px"

        this.menuTopLeftState   = "inArreaLeft"
        this.menuTopRightState  = "inArreaRight"
        this.menuTopLeft        = this.menuWidth + "px"
        this.menuTopRight       = this.menuWidth + "px"
        this.menuTopTop         = "0px"
        this.menuTopHeight      = this.menuHeight + "px"

        this.menuBottomLeft   = this.menuWidth + "px"
        this.menuBottomRight  = this.menuWidth + "px"
        this.menuBottomBottom = "0px"
        this.menuBottomHeight = this.menuHeight + "px"

        this.mainArreaLeftState = "inArreaLeft"
        this.mainArreaRightState= "inArreaRight"
        this.mainArreaLeft      = this.menuWidth  + "px"
        this.mainArreaTop       = this.menuHeight + "px"
        this.mainArreaRight     = this.menuWidth  + "px"
        this.mainArreaBottom    = this.menuHeight + "px"
    }
    
    public getMenuWidth() : number {
        return this.menuWidth
    }

    toggleLeftMenu() {
        
        if  ( this.menuLeftState === "inMenuLeft" )  {
            this.menuLeftState      = "outMenuLeft"
            this.menuTopLeftState   = "outArreaLeft"
            this.mainArreaLeftState = "outArreaLeft"
            this.menuLeftLeft       = -this.menuWidth  + "px"
            this.menuTopLeft        = "0px"
            this.mainArreaLeft      = "0px"
            this.menuBottomLeft     = "0px"
        }
        else  {
            this.menuLeftState      = "inMenuLeft"
            this.menuTopLeftState   = "inArreaLeft"
            this.mainArreaLeftState = "inArreaLeft"
            this.menuLeftLeft       = "0px"
            this.menuTopLeft        = this.menuWidth  + "px"
            this.mainArreaLeft      = this.menuWidth  + "px"
            this.menuBottomLeft     = this.menuWidth  + "px"
        }
        
    }
    
    toggleTopMenu() {
        
        if  ( this.menuTopTop === "0px" )  {
            this.menuTopTop = -this.menuHeight + "px"
            this.mainArreaTop = "0px"
        }
        else  {
            this.menuTopTop = "0px"
            this.mainArreaTop = this.menuHeight + "px"
        }
    }
    
    toggleRightMenu() {
        
        if  ( this.menuRightState === "inMenuRight" )  {
            this.menuRightState     = "outMenuRight"
            this.menuTopRightState  = "outArreaRight"
            this.mainArreaRightState= "outArreaRight"
            this.menuRightRight     = -this.menuWidth  + "px"
            this.mainArreaRight     = "0px"
            this.menuTopRight       = "0px"
            this.menuBottomRight    = "0px"
        }
        else  {
            this.menuRightState     = "inMenuRight"
            this.menuTopRightState  = "inArreaRight"
            this.mainArreaRightState= "inArreaRight"
            this.menuRightRight     = "0px"
            this.mainArreaRight     = this.menuWidth  + "px"
            this.menuTopRight       = this.menuWidth  + "px"
            this.menuBottomRight    = this.menuWidth  + "px"
        }
    }
    
    toggleBottomMenu() {
     
        if  ( this.menuBottomBottom === "0px" )  {
            this.menuBottomBottom = -this.menuHeight + "px"
            this.mainArreaBottom = "0px"
        }
        else {
            this.menuBottomBottom = "0px"
            this.mainArreaBottom = "0px"
        }
    }
    
}



