// Update this page (the content is just a fallback if you fail to update the page)

import { MadeWithDyad } from "@/components/made-with-dyad";
import FileMonitor from "@/components/FileMonitor";

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Monitor de Pasta do Google Drive</h1>
          <p className="text-xl text-gray-600">
            Monitore e processe arquivos PDF automaticamente
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto">
          <FileMonitor />
        </div>
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;