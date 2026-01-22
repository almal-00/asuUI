import { inject, Injectable } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AsuCompNameDisplay } from '../entity/asu-comp-name-display';

@Injectable({
  providedIn: 'root',
})
export class CompNameFoundFormService {

  private formBuilder = inject ( FormBuilder )

  compNameFoundForm : FormGroup = this.formBuilder.group ( { sq: this.formBuilder.group({}) } )

  public init ( asuCompNameDisplayList : AsuCompNameDisplay []) : void {
    this.compNameFoundForm = this.formBuilder.group ( { sq : this.formBuilder.group ( { selected: this.formBuilder.array(asuCompNameDisplayList.map(a => a.selected == null ? false : a.selected))
                                                                                      , quan    : this.formBuilder.array(asuCompNameDisplayList.map(a => a.quan == null ? "" : a.quan))
                                                                                      , id      : this.formBuilder.array(asuCompNameDisplayList.map(a => a.asuCompNameID))
                                                                                      }
                                                                                    )
                                                      }
                                                  )
  }

  setSelected ( value : boolean )  : void {

    const selectedControl = this.compNameFoundForm.get('sq.selected')
    if  ( selectedControl )  {
      let newSelected = []
      for ( let i = 0; i < selectedControl.value.length; i++ )  newSelected.push (value)
      const sq = this.compNameFoundForm.get('sq') as FormGroup
      sq.patchValue ( { selected : newSelected } )
    }

    
  }
  
  public getSelectedIDList() : number[] {
    let a : number [] = []

    // alert (
    //   "compNameFoundForm = " + this.compNameFoundFormService.compNameFoundForm
    //   + "\ncompNameFoundForm.value = " + this.compNameFoundFormService.compNameFoundForm.value
    //   + "\ncompNameFoundForm.value.sq = " + JSON.stringify(this.compNameFoundFormService.compNameFoundForm.value.sq)
    //   //+ "\ncompNameFoundForm.value.sq.selected = " + this.compNameFoundForm.value.sq.selected
    // )
    if  ( this.compNameFoundForm.value.sq.selected )  {
      for ( let i = 0; i < this.compNameFoundForm.value.sq.selected.length; i++ )  {
        if  ( this.compNameFoundForm.value.sq.selected[i] === true )  a.push ( this.compNameFoundForm.value.sq.id[i] )
      }
    }
    return a
  }

}
