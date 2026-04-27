"use client";

import Link from "next/link";
import Image from "next/image";
import { SearchIcon, MenuIcon } from "@/components/icons";

export function Header() {
  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 16,
        width: "100%",
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          backgroundColor: "rgb(55, 55, 55)",
          color: "rgb(255, 255, 255)",
          padding: "8px 0px",
          fontSize: "15px",
          lineHeight: "22.5px",
          textTransform: "uppercase",
        }}
        className="hidden md:block"
      >
        <div
          style={{
            maxWidth: "1140px",
            margin: "0 auto",
            padding: "0 15px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <Link
              href="/support"
              style={{
                color: "rgb(255, 255, 255)",
                textDecoration: "none",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "0.8";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "1";
              }}
            >
              Customer Support
            </Link>
          </div>
          <div style={{ display: "flex", gap: "20px" }}>
            <Link
              href="/signup"
              style={{
                color: "rgb(255, 255, 255)",
                textDecoration: "none",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "0.8";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "1";
              }}
            >
              Sign up for an account
            </Link>
            <Link
              href="/signin"
              style={{
                color: "rgb(255, 255, 255)",
                textDecoration: "none",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "0.8";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "1";
              }}
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div
        style={{
          backgroundColor: "rgb(0, 147, 208)",
          padding: "20px 0px",
        }}
      >
        <div
          style={{
            maxWidth: "1140px",
            margin: "0 auto",
            padding: "0 15px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Logo */}
          <Link href="/">
            <Image
              src="/images/core_logo_light_tag_325x145.png"
              alt="Core Retail"
              width={325}
              height={145}
              style={{
                width: "165px",
                height: "auto",
              }}
              priority
            />
          </Link>

          {/* Right Side Actions */}
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            {/* Search Button */}
            <button
              style={{
                background: "white",
                borderRadius: "4px",
                padding: "8px 16px",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "0.9";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "1";
              }}
              aria-label="Search"
            >
              <SearchIcon className="text-gray-700" />
            </button>

            {/* Menu Toggle */}
            <button
              style={{
                background: "transparent",
                color: "white",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "8px",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "0.8";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "1";
              }}
              aria-label="Menu"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
