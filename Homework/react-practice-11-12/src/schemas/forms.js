import { z } from 'zod';

export const loginSchema = z.object({
    email: z.string().min(1, 'Введите email').email('Некорректный формат email'),
    password: z.string().min(6, 'Минимум 6 символов'),
});

export const orderSchema = z.object({
    customerName: z.string().min(2, 'Введите имя заказчика'),
    items: z
        .array(
            z.object({
                name: z.string().min(1, 'Укажите название'),
                quantity: z.coerce.number().int('Только целое число').min(1, 'Минимум 1'),
                price: z.coerce.number().positive('Цена должна быть больше 0'),
            })
        )
        .min(1, 'Добавьте хотя бы один товар'),
});