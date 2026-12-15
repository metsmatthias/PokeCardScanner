"use client"
import { CollectionContextType } from "@/types/card";
import React from "react";

export const CollectionContext = React.createContext<CollectionContextType | undefined>(undefined)