import { useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { orderSchema } from '../schemas/forms';

function OrderForm() {
    const [submittedOrder, setSubmittedOrder] = useState(null);

    const {
        register,
        control,
        handleSubmit,
        watch,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(orderSchema),
        mode: 'onBlur',
        defaultValues: {
            customerName: '',
            items: [{ name: '', quantity: 1, price: '' }],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'items',
    });

    const watchedItems = watch('items') || [];
    const totalAmount = watchedItems.reduce((sum, item) => {
        const qty = Number(item.quantity) || 0;
        const price = Number(item.price) || 0;
        return sum + qty * price;
    }, 0);

    async function onSubmit(data) {
        await new Promise((resolve) => setTimeout(resolve, 300));
        setSubmittedOrder({
            ...data,
            total: data.items.reduce((sum, i) => sum + i.quantity * i.price, 0),
        });
        reset({
            customerName: '',
            items: [{ name: '', quantity: 1, price: '' }],
        });
    }

    return (
        <div className="card">
            <h2 style={{ marginTop: 0, fontSize: '18px' }}>Оформление заказа</h2>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="field">
                    <label>Имя заказчика</label>
                    <input {...register('customerName')} placeholder="Иван Иванов" />
                    {errors.customerName && (
                        <p className="error-text">{errors.customerName.message}</p>
                    )}
                </div>

                <div style={{ marginBottom: '12px' }}>
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '8px',
                        }}
                    >
                        <strong style={{ fontSize: '14px' }}>Позиции заказа</strong>
                        <button
                            type="button"
                            onClick={() => append({ name: '', quantity: 1, price: '' })}
                        >
                            Добавить товар
                        </button>
                    </div>

                    {errors.items?.root && (
                        <p className="error-text">{errors.items.root.message}</p>
                    )}

                    {fields.map((field, index) => (
                        <div
                            key={field.id}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: '2fr 1fr 1fr auto',
                                gap: '8px',
                                alignItems: 'start',
                                marginBottom: '10px',
                            }}
                        >
                            <div>
                                <input
                                    {...register(`items.${index}.name`)}
                                    placeholder="Название товара"
                                />
                                {errors.items?.[index]?.name && (
                                    <p className="error-text">{errors.items[index].name.message}</p>
                                )}
                            </div>

                            <div>
                                <input
                                    type="number"
                                    {...register(`items.${index}.quantity`)}
                                    placeholder="Кол-во"
                                />
                                {errors.items?.[index]?.quantity && (
                                    <p className="error-text">{errors.items[index].quantity.message}</p>
                                )}
                            </div>

                            <div>
                                <input
                                    type="number"
                                    {...register(`items.${index}.price`)}
                                    placeholder="Цена"
                                />
                                {errors.items?.[index]?.price && (
                                    <p className="error-text">{errors.items[index].price.message}</p>
                                )}
                            </div>

                            <button
                                type="button"
                                className="danger"
                                onClick={() => remove(index)}
                                disabled={fields.length === 1}
                            >
                                Удалить
                            </button>
                        </div>
                    ))}
                </div>

                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingTop: '12px',
                        borderTop: '1px solid #e4e4e7',
                    }}
                >
                    <strong>Итого: {totalAmount} ₽</strong>
                    <button type="submit" className="primary" disabled={isSubmitting}>
                        {isSubmitting ? 'Сохранение...' : 'Оформить заказ'}
                    </button>
                </div>
            </form>

            {submittedOrder && (
                <div
                    style={{
                        marginTop: '16px',
                        padding: '12px',
                        background: '#f4f4f5',
                        borderRadius: '6px',
                        fontSize: '14px',
                    }}
                >
                    Заказ для <strong>{submittedOrder.customerName}</strong> на сумму{' '}
                    <strong>{submittedOrder.total} ₽</strong> сформирован ({submittedOrder.items.length} поз.).
                </div>
            )}
        </div>
    );
}

export default OrderForm;