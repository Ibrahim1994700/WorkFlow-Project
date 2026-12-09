import { FormControl, FormGroup, Validators } from "@angular/forms";



 export function buildDynamicForm(filterFormData: FormField, formBuilder: any, formGroup: FormGroup): any {
  const sortedFields = filterFormData.fields.sort((a, b) => a.sort - b.sort);
    sortedFields.forEach((field, index) => {
      formGroup.addControl(
        field.formControlName,
        new FormControl(field.value, field.isRequired ? [Validators.required] : []),
      );
      formBuilder.formControl[index] = field;
    });

    return { formGroup, formBuilder };
  }
