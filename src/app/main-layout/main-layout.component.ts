import { Component, OnInit, ElementRef, inject, signal } from '@angular/core';
import { trigger, state, style, transition, animate, query, animateChild, group, keyframes } from '@angular/animations'; // all https://angular.dev/guide/animations#animations-api-summary
import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup } from '@angular/cdk/drag-drop';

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
                              , CdkDrag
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
                                         , state ( 'outMenuLeft', style({transform: 'translate3d(' + '-1000' + 'px, 0, 0)'}) )
                                         , transition ( 'inMenuLeft => outMenuLeft'
                                                    , animate ( '400ms'
                                                              , keyframes ( [
                                                                            style({ right: '0px'   , offset: 0   })
                                                                          , style({ right: '-500px', offset: 0.5 })
                                                                          , style({ right: '-1000px', offset: 1   })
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
                                                                          , style({ left: '500px', offset: 0.5 })
                                                                          , style({ left: '1000px', offset: 1   })
                                                                          ]
                                                                         )
                                                              )
                                                    )
                                         , transition ( 'inArreaLeft => outArreaLeft'
                                                    , animate ( '400ms'
                                                             , keyframes ( [
                                                                            style({ left: '1000px'   , offset: 0   })
                                                                          , style({ left: '500px', offset: 0.5 })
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
                              , trigger ( 'slideMenuLeft'
                                       , [ state ( 'wide'  , style ( { gridTemplateColumns : '600px auto 100px' } ) )
                                         , state ( 'narrow', style ( { gridTemplateColumns : '200px auto 100px' } ) )
                                         , transition ( '* <=> *'
                                                    , animate('800ms ease-out')
                                                    , { 
                                                        params: {
                                                          'gdcWide':   '600px auto 100px'
                                                        , 'gdcNarrow': '200px auto 100px'
                                                        }
                                                      }
                                                    )
                                         ]
                                       
                                       )
                              , trigger ( 'slideMenuRight'
                                       , [ state ( 'wide'  , style ( { gridTemplateColumns : "200px auto 400px" } ) )
                                         , state ( 'narrow', style ( { gridTemplateColumns : "200px auto 100px" } ) )
                                         , transition ( '* <=> *'
                                                    , animate('800ms ease-out')
                                                    )
                                         ]
                                       )
                              ]
              , templateUrl: './main-layout.component_1.html'
              , styleUrl: './main-layout.component.css'
              }
            )
export class MainLayoutComponent implements OnInit {
    
              
    /*
    fadeAnimation = animation( [  style    ( { opacity: '{{ start }}' })
                              ,  animate ( '{{ time }}'
                                        ,  style ( { opacity: '{{ end }}' } )
                                        )
                              ]
                            , { params: { time: '1000ms', start: 0, end: 1 }}
                            )
    */

        
    
    menuWidthLeft  : string = "narrow"
    menuWidthRight : string = "narrow"
    
    gridTemplateRows : string = "5% 90% 5%"
    
    gridTemplateColumnsLeftWide    : string = "600px auto 100px"
    gridTemplateColumnsLeftNarrow  : string = "200px auto 100px"
    gridTemplateColumnsRightWide   : string = "200px auto 400px"
    gridTemplateColumnsRightNarrow : string = "200px auto 100px"
    
    menuWidth   : Map<string, number> = new Map<string, number>()
    menuHeight  : number = 70;
    
    menuLeftLeftManageDrag : number = 0
    menuLeftLeftManageDragRem : number = 0
    
    menuLeftState   : string = ""
    menuLeftWidth   : string = "auto"
    menuLeftLeft    : number = 0
    menuLeftTop     : number = 0
    menuLeftBottom  : number = 0
    menuLeftLeftRem : number = 0
    menuLeftWidthRem: number = 0
   
    menuRightState  : string = ""
    menuRightRight  : string = ""
    menuRightWidth  : string = ""
    menuRightTop    : string = ""
    menuRightBottom : string = ""
    
    menuTopLeftState    : string = ""
    menuTopRightState   : string = ""
    menuTopLeft         : number = 0
    menuTopRight        : string = ""
    menuTopTop          : string = ""
    menuTopHeight       : string = ""
    
    menuBottomLeft   : number = 0
    menuBottomRight  : string = ""
    menuBottomBottom : string = ""
    menuBottomHeight : string = ""
    
    mainArreaLeftState  : string = ""
    mainArreaRightState : string = ""
    mainArreaLeft       : number = 0
    mainArreaTop        : string = ""
    mainArreaRight      : string = ""
    mainArreaBottom     : string = ""
    
    elementRef : ElementRef = inject(ElementRef)
    
    constructor ( )  {
    }
    
    ngOnInit(): void {
        
        this.menuWidth.set ( "left", 500 )
        
        this.elementRef.nativeElement.style.setProperty ("--leftPosition", (this.menuWidth.get("left")! - 10) + "px" );
        this.elementRef.nativeElement.style.setProperty ("--slideBackGround", "orange" );
        this.elementRef.nativeElement.style.setProperty ("--result-background-color", "#fdf5e6" );
        this.elementRef.nativeElement.style.setProperty ("--gridTemplateRows", this.gridTemplateRows )
        //this.elementRef.nativeElement.style.setProperty ("--gridTemplateColumns", "200px auto 100px" )
        
        this.menuLeftLeftManageDrag = this.menuWidth.get("left")! - 5
        
        this.menuLeftState   = "inMenuLeft"
        this.menuLeftLeft    = 0
        this.menuLeftTop     = 0
        this.menuLeftBottom  = 0

        this.menuRightState  = "inMenuRight"
        this.menuRightRight  = "0px"
        this.menuRightWidth  = this.menuWidth.get("left") + "px"
        this.menuRightTop    = "0px"
        this.menuRightBottom = "0px"

        this.menuTopLeftState   = "inArreaLeft"
        this.menuTopRightState  = "inArreaRight"
        this.menuTopLeft        = this.menuWidth.get("left")!
        this.menuTopRight       = this.menuWidth.get("left") + "px"
        this.menuTopTop         = "0px"
        this.menuTopHeight      = this.menuHeight + "px"

        this.menuBottomLeft   = this.menuWidth.get("left")!
        this.menuBottomRight  = this.menuWidth.get("left") + "px"
        this.menuBottomBottom = "0px"
        this.menuBottomHeight = this.menuHeight + "px"

        this.mainArreaLeftState = "inArreaLeft"
        this.mainArreaRightState= "inArreaRight"
        this.mainArreaLeft      = this.menuWidth.get("left")!
        this.mainArreaTop       = this.menuHeight + "px"
        this.mainArreaRight     = this.menuWidth.get("left")  + "px"
        this.mainArreaBottom    = this.menuHeight + "px"
    }
    
    toggleLeftMenuGrid ( type : string )  {
        
        /*
        this.menuWidthLeft = "wide"
        */
        switch ( type ) {
            case 'enter':  this.menuWidthLeft = "wide";   break;
            case 'leave':  this.menuWidthLeft = "narrow"; break;
        }
        
    }
    
    toggleRightMenuGrid ( type : string )  {
        
        /*
        */
        switch ( type ) {
            case 'enter':  this.menuWidthRight = "wide";   break;
            case 'leave':  this.menuWidthRight = "narrow"; break;
        }
        
    }
    
    toggleLeftMenu() {
        
        if  ( this.menuLeftState === "inMenuLeft" )  {
            this.menuLeftState      = "outMenuLeft"
            this.menuTopLeftState   = "outArreaLeft"
            this.mainArreaLeftState = "outArreaLeft"
            this.menuLeftLeftRem    = this.menuLeftLeft
            this.menuLeftLeft       = 0
            this.menuLeftWidthRem   = this.menuWidth.get ( "left" )!
            this.menuWidth.set ( "left", 50 )
            this.menuLeftLeftManageDragRem = this.menuLeftLeftManageDrag
            this.menuLeftLeftManageDrag = -500
            this.menuTopLeft        = 0
            this.mainArreaLeft      = 0
            this.menuBottomLeft     = 0
        }
        else  {
            this.menuLeftState      = "inMenuLeft"
            this.menuTopLeftState   = "inArreaLeft"
            this.mainArreaLeftState = "inArreaLeft"
            
            this.menuWidth.set ( "left", this.menuLeftWidthRem )
            this.menuLeftLeft       = this.menuLeftLeftRem
            this.menuLeftLeftManageDrag = this.menuLeftLeftManageDragRem
            
            this.menuTopLeft        = this.menuWidth.get("left")!
            this.mainArreaLeft      = this.menuWidth.get("left")!
            this.menuBottomLeft     = this.menuWidth.get("left")!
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
            this.menuRightRight     = -this.menuWidth.get("left")!  + "px"
            this.mainArreaRight     = "0px"
            this.menuTopRight       = "0px"
            this.menuBottomRight    = "0px"
        }
        else  {
            this.menuRightState     = "inMenuRight"
            this.menuTopRightState  = "inArreaRight"
            this.mainArreaRightState= "inArreaRight"
            this.menuRightRight     = "0px"
            this.mainArreaRight     = this.menuWidth.get("left")  + "px"
            this.menuTopRight       = this.menuWidth.get("left")  + "px"
            this.menuBottomRight    = this.menuWidth.get("left")  + "px"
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
    
    mouseDown : boolean = false
    
    mouseEvent ( type : string
               , event : MouseEvent
               )  {
                   
        //console.log ( type + " : " + event )
        switch ( type )  {
            case "down":
                this.mouseDown = true
                break
            case "up":
                this.mouseDown = false
                //this.menuLeftLeftManageDrag = this.menuLeftLeft + this.menuWidth.get("left")!
                break
            case "move":
                switch ( this.mouseDown )  {
                    case true:
                        this.mouseDrag ( event )
                        break;
                }
                break
        }
    }
    
    mouseDrag ( event : MouseEvent )  {
        console.log ( "drag : x = " + event.clientX  + "; y = " + event.clientY + "; menuLeftLeftManageDrag = " + this.menuLeftLeftManageDrag )
        this.menuWidth.set ( "left", event.clientX - this.menuLeftLeft )
        this.menuTopLeft        = event.clientX
        this.mainArreaLeft      = event.clientX
        this.menuBottomLeft     = event.clientX
    }
    
    toggleLeftMenuWidth ( type : string
                       , event : MouseEvent
                       ) {
                           
        switch ( type )  {
            case "enter":
                this.menuLeftWidth = "auto"
                break;
            case "leave":
                this.menuLeftWidth = "100px"
                break;
            default:
                this.menuLeftWidth = "auto"
        }
    }
}



