export enum FileTypeEnum {
  DOCUMENT = 'document',
  SPREADSHEET = 'spreadsheet',
}

export interface FilesInterface {
  id: string;
  name: string;
  file_updated_at: string;
  type: FileTypeEnum;
}

export interface UserInterface {
  id: string;
  full_name: string;
  email: string;
  created_at: string;
  company_name: string;
  company_size: string;
  phone_number: string;
  company_website: string;
}
