"use client";
import { useAddress } from "@chopinframework/react";

export function ChopinLoginButton() {
  const { address, login, logout, isLoading } = useAddress();

  if (isLoading)
    return (
      <button
        className="px-5 py-2 rounded bg-[#ffe066] border-2 border-[#222] pixel-font text-[#1e3557] shadow pixel-border text-base hover:bg-[#fffbe6] transition"
        style={{ minWidth: 180 }}
      >Đang kiểm tra...</button>
    );
  if (!address)
    return (
      <button
        className="px-5 py-2 rounded bg-[#ffe066] border-2 border-[#222] pixel-font text-[#1e3557] shadow pixel-border text-base hover:bg-[#fffbe6] transition"
        style={{ minWidth: 180 }}
        onClick={login}
      >
        LOGIN CHOPIN
      </button>
    );
  return (
    <button
      className="px-5 py-2 rounded bg-[#1e3557] border-2 border-[#ffe066] pixel-font text-[#ffe066] shadow pixel-border text-base hover:bg-[#274a7a] transition"
      style={{ minWidth: 180 }}
      onClick={() => logout()}
    >
      LOGOUT
    </button>
  );
}
