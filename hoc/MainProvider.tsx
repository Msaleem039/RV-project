'use client';
import { persistor, store } from '@/store/store'
import React from 'react'
import { PersistGate } from 'redux-persist/integration/react'
import { Provider } from 'react-redux';
import { Toaster } from 'sonner';

const MainProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
            {children}
            <Toaster position='top-center'    />
        </PersistGate>
    </Provider>
  )
}

export default MainProvider