export const openApiSpecification = {
  "openapi": "3.1.0",
  "info": {
    "title": "OmniScale Enterprise SaaS API",
    "version": "1.0.0",
    "description": "Enterprise Multi-Tenant SaaS Gateway, Core IAM, Billing, CRM, Projects, HRMS, and Workflows"
  },
  "servers": [
    {
      "url": "http://localhost:8000/api/v1",
      "description": "API Gateway"
    }
  ],
  "paths": {
    "/auth/login": {
      "post": {
        "summary": "User Authentication",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "email": {
                    "type": "string"
                  },
                  "password": {
                    "type": "string"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "JWT Session"
          }
        }
      }
    },
    "/crm/leads": {
      "get": {
        "summary": "List Leads",
        "responses": {
          "200": {
            "description": "Leads Array"
          }
        }
      },
      "post": {
        "summary": "Create Lead",
        "responses": {
          "201": {
            "description": "Lead Created"
          }
        }
      }
    },
    "/projects": {
      "get": {
        "summary": "List Projects",
        "responses": {
          "200": {
            "description": "Projects List"
          }
        }
      }
    },
    "/hrms/employees": {
      "get": {
        "summary": "List Employees",
        "responses": {
          "200": {
            "description": "Employees List"
          }
        }
      }
    },
    "/workflows": {
      "get": {
        "summary": "List Workflows",
        "responses": {
          "200": {
            "description": "Workflows List"
          }
        }
      }
    }
  }
};
