"use client"

import React, { useState } from "react";
import VoiceInputComponent from "@/components/VoiceAI/VoiceInputComponent";
import { Bot, Zap } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function SolutionsVoice() {
  const [hoverName, setHovername] = useState(false);
  return (
    <section className="w-full p-5 bg-black/50">
      <div className="galaxy_bg opacity-40"></div>
      <div className=""></div>
      <div className="h-[90vh] mx-auto flex flex-col gap-3 items-center justify-center pt-20">
        {/* <BadgeV2 className="text-sm z-[1]">80% Sales conversion ratio</BadgeV2> */}
        <div className="info text-center">
          <h1 className="text-h2 leading-tight font-bold" onMouseOver={()=> setHovername(true)} onMouseLeave={()=> setHovername(false)}>
            ACMEVOICE
            <br />
            <span>
              A Voice Enabled Conversational AI
            </span>
          </h1>
          <p className="text-gray-200 px-10 md:px-20">
          Enhance Customer Experience through seamless Interactions
          </p>
        </div>
        <VoiceInputComponent />
      </div>
    </section>
  );
}

export default SolutionsVoice;
