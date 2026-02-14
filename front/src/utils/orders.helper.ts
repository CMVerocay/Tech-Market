export const createOrder = async (token: string, products:number[]) => {
    try {
        const response = await fetch (`http://localhost:3001/orders`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: token
            },
            body: JSON.stringify({products}),
        });
        if (response.ok) {
            alert("Compra realizada con éxito")
            return response.json();
        } else {
            alert("Fallo al realizar la compra")
            throw new Error("Fallo al crear la orden");
        }
    } catch (error: any) {
        throw new Error(error);
    }
};

export const getOrders = async (token: string) => {
    try {
        const response = await fetch (`http://localhost:3001/users/orders`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: token
            }
        });
        return response.json();
    } catch (error: any) {
        throw new Error(error);
    }
};