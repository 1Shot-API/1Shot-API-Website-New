"use client";

import "swagger-ui-react/swagger-ui.css";
import "../openapi.css";
import SwaggerUI from "swagger-ui-react";

type OpenApiRendererProps = {
  specUrl: string;
};

export function OpenApiRenderer({ specUrl }: OpenApiRendererProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <SwaggerUI
        url={specUrl}
        docExpansion="list"
        defaultModelsExpandDepth={1}
        displayRequestDuration={true}
        tryItOutEnabled={true}
      />
    </div>
  );
}
