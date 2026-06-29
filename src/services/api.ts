// حتماً فایل db.json را در پوشه src قرار داده باشید
import db from "../db.json";
import { Products } from "../Types/server";

/**
 * دریافت لیست تمام محصولات
 */
export async function getProducts(): Promise<Products[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(db.product), 300);
    });
}

/**
 * دریافت یک محصول خاص بر اساس ID
 * @param id شناسه‌ی محصول (می‌تواند عدد یا رشته باشد)
 */
export async function getProduct(id: string | number): Promise<Products | undefined> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const product = db.product.find((p: Products) => String(p.id) === String(id));
            
            if (product) {
                resolve(product);
            } else {
                reject(new Error("Product not found"));
            }
        }, 300);
    });
}

/**
 * شبیه‌سازی عملیات لاگین
 */
export async function login(username: string, password: string) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // در اینجا اگر در db.json بخش users را اضافه کردید، از آن استفاده کنید
            // فعلاً برای جلوگیری از خطا، یک پاسخ موفق فرستاده می‌شود
            if (username && password) {
                resolve({ token: "fake-jwt-token", username });
            } else {
                reject(new Error("Invalid credentials"));
            }
        }, 500);
    });
}
