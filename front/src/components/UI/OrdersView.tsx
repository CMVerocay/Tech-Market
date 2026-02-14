'use client'

import { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { getOrders } from "../../utils/orders.helper";
import { IOrder } from "@/interfaces/Orders/IOrder";

const OrdersView = () => {
    const {dataUser} = useAuth();
    const [orders, setOrders] = useState<IOrder[]>([]);

    const handleGetOrders = async () => {
        if(dataUser?.token) {
            const response = await getOrders(dataUser?.token);
            setOrders(response)
    }
    };

    useEffect(() => {
        handleGetOrders();
    }, [dataUser]);

return (
    <div className="w-full min-h-screen flex flex-col items-center py-12">
        <h1 className="text-3xl font-semibold text-chocolate mb-8 mt-20">Mis órdenes</h1>

        <div className="w-full max-w-3xl flex flex-col gap-6">
            {orders.length ?
                orders.map((order) => {
                    return (
                        <div key={order.id} className="bg-bone rounded-xl shadow-2xl p-6">
                            <p className="text-lg font-semibold text-chocolate">Orden N° {order.id}</p>
                            <p className="text-sm text-gray-600">Fecha: {new Date (order.date).toLocaleDateString()}</p>
                            <p className="text-sm text-wine">Estado: {order.status}</p>
                        </div>
                    )
                }) : (
                    <div className="text-center text-chocolate text-lg font-bold bg-bone rounded-xl shadow-2xl p-6 mx-auto">No tienes órdenes realizadas</div>
                )}
            </div>
        </div>
    )
}


export default OrdersView