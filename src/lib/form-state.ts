export interface FormState { error: string; success: string; fieldErrors: Record<string, string[]>; }
export const initialFormState: FormState = { error: "", success: "", fieldErrors: {} };
export function fail(error: string): FormState { return { error, success: "", fieldErrors: {} }; }
export function ok(success: string): FormState { return { error: "", success, fieldErrors: {} }; }
