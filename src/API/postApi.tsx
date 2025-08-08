// https://v6.exchangerate-api.com/v6/e114a5647583c4e9a1b61bd0/latest/USD

import axios from "axios";

const api = axios.create({
    baseURL: 'https://v6.exchangerate-api.com/v6/e114a5647583c4e9a1b61bd0'
});

export const currencyConverter = (fromCurrency:any, toCurrency:any, amount:any) => {
    return api.get(`/pair/${fromCurrency}/${toCurrency}/${amount}`);
}