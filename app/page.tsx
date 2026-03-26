"use client";
import React from "react";
import { useEffect } from "react";
import { supabase } from "../lib/supabase";

export default function Home() {

  const testConnection = async () => {
    const { error } = await supabase.auth.getSession();

    if (error) {
      console.log("Error:", error.message);
    } else {
      console.log("Supabase connected ✅");
    }
  };

  useEffect(() => {
    testConnection();
  }, []);

  return <h1 className="text-2xl p-10">Home Page</h1>;
}