"use client"; 

import Logo from "./logo"; 
import SearchBar from "./search-bar"; 
import NavActions from "./nav-actions"; 
import CartButton from "./cart-button"; 
import CategoryBar from "./category-bar"; 
import { useTranslation } from "react-i18next"; 

export default function Navbar() { 
  const { t } = useTranslation(); 
 
  return ( 
    <header className="w-full shadow-sm relative z-50 select-none"> 
      <nav className="bg-[#f5e4da] border-b border-[#e6cebf] px-3 sm:px-6 py-1.5 sm:py-2.5">
        <div className="mx-auto flex max-w-screen-2xl flex-wrap sm:flex-nowrap items-center justify-between gap-x-2 gap-y-2 sm:gap-5">
          <div className="order-1 flex items-center gap-2 sm:gap-4 shrink-0">
            <Logo /> 
          </div> 
          <div className="order-3 sm:order-2 basis-full sm:basis-auto flex-1 min-w-0 max-w-2xl mx-0 sm:mx-4">
            <SearchBar /> 
          </div>
          <div className="order-2 sm:order-3 flex items-center gap-1 sm:gap-5 shrink-0">
            <NavActions /> 
            <div className="hidden sm:block w-px bg-[#e6cebf] h-6 self-center" />
            <CartButton /> 
          </div> 
        </div> 
      </nav> 
      <CategoryBar /> 
    </header> 
  ); 
}