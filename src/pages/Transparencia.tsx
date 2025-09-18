import React from 'react';
import { FileText, DollarSign, Download } from 'lucide-react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import TransparenciaGallery from '../components/TransparenciaGallery';

export default function Transparencia() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-inaas-indigo">
      <div className="py-0">
        <PageTitle 
          title="TRANSPARÊNCIA" 
          subtitle="Comprometidos com a ética e a responsabilidade, divulgamos nossos relatórios, prestações de contas e documentos oficiais."
        />
      </div>
      
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        
          <div className="space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="rounded-inaas p-6 md:p-8">
              <div className="flex items-center space-x-4 mb-4">
                <FileText className="w-8 h-8 text-inaas-orange" />
                <h3 className="text-2xl font-semibold text-white">Relatórios Anuais</h3>
              </div>
              <p className="text-white/90 text-lg">
                Atividades, números e aprendizados.
              </p>
            </div>

            <div className="rounded-inaas p-6 md:p-8">
              <div className="flex items-center space-x-4 mb-4">
                <DollarSign className="w-8 h-8 text-inaas-orange" />
                <h3 className="text-2xl font-semibold text-white">Prestação de Contas</h3>
              </div>
              <p className="text-white/90 text-lg">
                Entradas, saídas e critérios de seleção.
              </p>
            </div>
          </div>

          {/* Seção de Documentos para Download */}
          <div>
            <h3 className="text-2xl font-semibold text-white mb-8 text-center">
              Documentos Oficiais
            </h3>
            <div className="flex flex-col items-center space-y-4">
              <a
                href="https://drive.usercontent.google.com/download?id=1ph_nwDsx2n6gFdw2oj5Udr8ZDa3Av0ZB&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Certidão Negativa de Débitos do Distrito Federal</span>
              </a>

              <a
                href="https://drive.usercontent.google.com/download?id=1Eym7us88C4G5YqRiiSnsPHBH7wVAjnIT&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Certidão Trabalhista</span>
              </a>

              <a
                href="https://drive.usercontent.google.com/download?id=14_uu0DMa8BUnarMkoT179nyldtX1dUtH&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Certidão Tributos Federais e à Dívida</span>
              </a>

              <a
                href="https://drive.usercontent.google.com/download?id=1jbUk8lKWY1eKiVGBFn1JudEQjb2j3LoA&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Consulta Regularidade do Empregador</span>
              </a>

              <a
                href="https://drive.usercontent.google.com/download?id=1QU-vV4a2qi7rtgDGUYPRU58HvGGDOODZ&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Transparência</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-white mb-8 text-center">
              Galeria de Atividades
            </h3>
            <TransparenciaGallery />
          </div>
          </div>
        </div>
    </Layout>
  );
}