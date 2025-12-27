import { registerApi, loginApi } from "./auth.api";

export async function registerService(formData) {
    return await registerApi(formData);
}

export async function loginService(formData) {
    return await loginApi(formData);
}