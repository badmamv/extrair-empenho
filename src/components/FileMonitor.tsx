"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileText, Folder, RefreshCw, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { toast } from "sonner";

interface ProcessedFile {
  id: string;
  name: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  ne?: string;
  nc?: string;
  valor?: string;
  error?: string;
  processedAt?: Date;
}

const FileMonitor = () => {
  const [files, setFiles] = useState<ProcessedFile[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Simulate monitoring a folder for new PDF files
  const startMonitoring = () => {
    setIsMonitoring(true);
    toast.success("Monitoramento iniciado", {
      description: "Monitorando a pasta do Google Drive por novos arquivos PDF"
    });
  };

  const stopMonitoring = () => {
    setIsMonitoring(false);
    toast.info("Monitoramento parado");
  };

  // Simulate processing a file
  const processFile = (fileId: string) => {
    setFiles(prev => prev.map(file => 
      file.id === fileId 
        ? { ...file, status: 'processing' } 
        : file
    ));

    // Simulate processing delay
    setTimeout(() => {
      setFiles(prev => prev.map(file => {
        if (file.id === fileId) {
          // Simulate different outcomes
          const outcomes = ['completed', 'error'];
          const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];
          
          if (outcome === 'completed') {
            return {
              ...file,
              status: 'completed',
              ne: `NE${Math.floor(Math.random() * 900 + 100)}`,
              nc: `2025NC${Math.floor(Math.random() * 900000 + 100000)}`,
              valor: `${(Math.random() * 10000).toFixed(2)}`,
              processedAt: new Date()
            };
          } else {
            return {
              ...file,
              status: 'error',
              error: 'Erro ao extrair dados do PDF'
            };
          }
        }
        return file;
      }));
    }, 2000);
  };

  // Simulate adding new files
  const addNewFiles = () => {
    const newFiles: ProcessedFile[] = [
      {
        id: `file-${Date.now()}-1`,
        name: `Requisição_${Math.floor(Math.random() * 1000)}.pdf`,
        status: 'pending'
      },
      {
        id: `file-${Date.now()}-2`,
        name: `NE${Math.floor(Math.random() * 900 + 100)}_Documento.pdf`,
        status: 'pending'
      }
    ];
    
    setFiles(prev => [...newFiles, ...prev]);
    toast.info(`${newFiles.length} novos arquivos detectados`);
  };

  const getStatusIcon = (status: ProcessedFile['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'processing':
        return <RefreshCw className="h-4 w-4 text-blue-500 animate-spin" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getStatusText = (status: ProcessedFile['status']) => {
    switch (status) {
      case 'completed':
        return 'Processado';
      case 'error':
        return 'Erro';
      case 'processing':
        return 'Processando';
      default:
        return 'Pendente';
    }
  };

  const getStatusVariant = (status: ProcessedFile['status']) => {
    switch (status) {
      case 'completed':
        return 'default';
      case 'error':
        return 'destructive';
      case 'processing':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Folder className="h-5 w-5" />
          Monitor de Pasta - Google Drive
        </CardTitle>
        <div className="flex gap-2">
          <Button 
            onClick={addNewFiles}
            variant="outline"
            size="sm"
          >
            Adicionar Arquivos de Teste
          </Button>
          {isMonitoring ? (
            <Button 
              onClick={stopMonitoring}
              variant="destructive"
              size="sm"
            >
              Parar Monitoramento
            </Button>
          ) : (
            <Button 
              onClick={startMonitoring}
              variant="default"
              size="sm"
            >
              Iniciar Monitoramento
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                Pendente: {files.filter(f => f.status === 'pending').length}
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                <RefreshCw className="h-3 w-3" />
                Processando: {files.filter(f => f.status === 'processing').length}
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                <CheckCircle className="h-3 w-3" />
                Concluído: {files.filter(f => f.status === 'completed').length}
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                Erro: {files.filter(f => f.status === 'error').length}
              </Badge>
            </div>
          </div>
          <Button 
            onClick={() => {
              files.filter(f => f.status === 'pending').forEach(file => {
                processFile(file.id);
              });
            }}
            disabled={files.filter(f => f.status === 'pending').length === 0 || isLoading}
            size="sm"
          >
            Processar Pendentes
          </Button>
        </div>
        
        <ScrollArea className="h-[400px] w-full rounded-md border p-4">
          {files.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <Folder className="h-12 w-12 mb-4" />
              <p>Nenhum arquivo encontrado</p>
              <p className="text-sm mt-2">Inicie o monitoramento para detectar novos arquivos</p>
            </div>
          ) : (
            <div className="space-y-4">
              {files.map((file) => (
                <div 
                  key={file.id} 
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={getStatusVariant(file.status)}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(file.status)}
                            {getStatusText(file.status)}
                          </div>
                        </Badge>
                        {file.processedAt && (
                          <span className="text-xs text-muted-foreground">
                            {file.processedAt.toLocaleTimeString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    {file.status === 'completed' && (
                      <div className="text-sm text-muted-foreground">
                        <div>NE: {file.ne}</div>
                        <div>NC: {file.nc}</div>
                        <div>Valor: R$ {file.valor}</div>
                      </div>
                    )}
                    
                    {file.status === 'error' && (
                      <div className="text-sm text-red-500">
                        {file.error}
                      </div>
                    )}
                    
                    {file.status === 'pending' && (
                      <Button 
                        size="sm"
                        onClick={() => processFile(file.id)}
                      >
                        Processar
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default FileMonitor;