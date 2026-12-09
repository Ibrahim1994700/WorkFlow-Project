
interface MetricCard {
  title: string;
  value: string;
  status: 'need-comprehension' | 'approved-by-you' | 'rejected-by-you' | 'need-approve';
  tone: 'blue' | 'green' | 'red' | 'purple';
  icon: string;
}

interface QuickAccessItem {
  id: string;
  title: string;
  icon: string;
  tone: 'rose' | 'red' | 'green' | 'blue' | 'purple';
  route: string;
  status?: MetricCard['status'];
}

interface FormField {

   formCnfiguration: {
      layout: string,
      columns:number,
      gap: number,
      labelPosition: string,
      name: string,
      row: number,

    },
  fields: Array<FieldConfig> | [],





}


interface FieldConfig  {
  type: string;
  name: string;
  id: string;
  formControlName: string;
  labelEn: string;
  labelAr: string;
  value: string;
  placeholderAr: string;
  placeholderEn: string;
  sort: number;
  isRequired: boolean;
  errorConfiuration: {
    errorMessageAr: string;
    errorMessageEn: string;
    errorMessagePosition: string;
    errorMessageColor: string;
    errorMessageFontSize: number;
  };


}
interface StaffCard {
  name: string;
  role: string;
  total: number;
  change: number;
  duration: number;
  avatar: string;
}
