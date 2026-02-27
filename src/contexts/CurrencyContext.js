// contexts/CurrencyContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext'; // Добавьте импорт AuthContext

const CurrencyContext = createContext();

export const useCurrency = () => useContext(CurrencyContext);

export const CurrencyProvider = ({ children }) => {
  const { user } = useAuth(); // Получаем пользователя
  const [currency, setCurrency] = useState('KZT');

  const exchangeRates = {
    KZT: 1, // Базовая валюта
    USD: 0.0022, // Пример: 1 KZT = 0.0022 USD (≈450 KZT = 1 USD)
  };

  // СИНХРОНИЗИРУЕМ ВАЛЮТУ С ПРОФИЛЕМ ПОЛЬЗОВАТЕЛЯ
  useEffect(() => {
    if (user?.currency) {
      console.log('Setting currency from user profile:', user.currency);
      setCurrency(user.currency);
      
      // Также сохраняем в localStorage для случая, если пользователь не залогинен
      localStorage.setItem('preferredCurrency', user.currency);
    } else {
      // Если в профиле нет валюты, используем из localStorage
      const savedCurrency = localStorage.getItem('preferredCurrency');
      if (savedCurrency) {
        setCurrency(savedCurrency);
      }
    }
  }, [user]); // Зависимость от user

  // Обновляем localStorage при изменении валюты
  useEffect(() => {
    localStorage.setItem('preferredCurrency', currency);
  }, [currency]);

  const convertAmount = (amount, fromCurrency = 'KZT', toCurrency = currency) => {
    if (!amount || isNaN(amount)) return 0;
    
    const amountNum = parseFloat(amount);
    
    // Если текущая валюта совпадает с валютой транзакции, не конвертируем
    if (toCurrency === fromCurrency) {
      return amountNum;
    }
    
    // Конвертация через KZT как базовую валюту
    const amountInKZT = fromCurrency === 'KZT' 
      ? amountNum 
      : amountNum / exchangeRates[fromCurrency];
    
    const converted = toCurrency === 'KZT'
      ? amountInKZT
      : amountInKZT * exchangeRates[toCurrency];
    
    return converted;
  };

  const formatCurrency = (amount, fromCurrency = 'KZT', options = {}) => {
    const convertedAmount = convertAmount(amount, fromCurrency, currency);
    
    const currencyFormats = {
      KZT: {
        symbol: '₸',
        locale: 'kk-KZ',
        options: {
          style: 'currency',
          currency: 'KZT',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
          ...options
        }
      },
      USD: {
        symbol: '$',
        locale: 'en-US',
        options: {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          ...options
        }
      }
    };

    const format = currencyFormats[currency];
    
    try {
      const formatted = new Intl.NumberFormat(format.locale, format.options)
        .format(convertedAmount);
      
      // Заменяем код валюты на символ для красивого отображения
      return formatted.replace(/KZT|USD/g, format.symbol);
    } catch (error) {
      // Fallback форматирование
      return `${format.symbol}${convertedAmount.toFixed(currency === 'USD' ? 2 : 0)}`;
    }
  };

  const value = {
    currency,
    setCurrency,
    convertAmount,
    formatCurrency,
    exchangeRates,
    availableCurrencies: ['KZT', 'USD']
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};