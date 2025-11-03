import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, BarChart2, Linkedin, MessageCircle } from "lucide-react";

export default function AscendLinktree() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-900 p-6">
      {/* Logo / Nome */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Ascend Consultoria</h1>
        <p className="text-gray-600 mt-2 text-sm">
          Gestão Farmacêutica Especializada
        </p>
      </div>

      {/* Frase de impacto */}
      <Card className="max-w-md w-full mb-6 shadow-sm border-gray-200">
        <CardContent className="text-center py-4">
          <p className="text-gray-700 text-base">
            Soluções estratégicas para farmácias independentes aumentarem
            rentabilidade com gestão inteligente.
          </p>
        </CardContent>
      </Card>

      {/* Botões de links */}
      <div className="flex flex-col gap-3 w-full max-w-sm">
        <Button
          variant="outline"
          className="w-full flex items-center justify-center gap-2 text-base"
          asChild
        >
          <a href="https://wa.me/+5545998226126" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-5 h-5" /> Fale conosco no WhatsApp
          </a>
        </Button>

        <Button
          variant="outline"
          className="w-full flex items-center justify-center gap-2 text-base"
          asChild
        >
          <a href="https://linkedin.com/in/henrique-farinela-12ab0b1b9/" target="_blank" rel="noopener noreferrer">
            <Linkedin className="w-5 h-5" /> LinkedIn do nosso especialista
          </a>
        </Button>

        <Button
          variant="outline"
          className="w-full flex items-center justify-center gap-2 text-base"
          asChild
        >
          <a href="mailto:hfarinela@gmail.com">
            <Mail className="w-5 h-5" /> Envie um e-mail
          </a>
        </Button>

        <Button
          className="w-full flex items-center justify-center gap-2 text-base bg-blue-600 hover:bg-blue-700 text-white"
          asChild
        >
          <a href="https://ascend.bio/diagnostico" target="_blank" rel="noopener noreferrer">
            <BarChart2 className="w-5 h-5" /> Agende seu Diagnóstico Gratuito
          </a>
        </Button>
      </div>

      {/* Rodapé */}
      <footer className="mt-10 text-xs text-gray-500">
        © 2025 Ascend Consultoria · Gestão Farmacêutica
      </footer>
    </div>
  );
}