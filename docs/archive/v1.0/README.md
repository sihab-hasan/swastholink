# SwasthoLink — Full Product Documentation v1.0

**Canonical full-product target specification — not a claim of completed implementation.** The product comprises all twelve product areas, with five applications, two services and seven shared packages. The full registry is the scope authority; narrower historical implementation evidence is not a scope limit.

| Metric                           | Target |
| -------------------------------- | -----: |
| Product areas                    |     12 |
| Applications                     |      5 |
| Services                         |      2 |
| Workspace packages               |      7 |
| Page routes                      |    465 |
| Laravel domains                  |     19 |
| Laravel modules                  |    215 |
| Laravel business operations      |    726 |
| AI features                      |     17 |
| AI business operations           |     18 |
| Business tables                  |    240 |
| Total page + business API routes |   1209 |

## Documentation index

- [api/API_CONTRACTS.md](api/API_CONTRACTS.md)
- [api/ROUTE_REGISTRY.md](api/ROUTE_REGISTRY.md)
- [applications/ACCOUNT_SPECIFICATION.md](applications/ACCOUNT_SPECIFICATION.md)
- [applications/ADMIN_SPECIFICATION.md](applications/ADMIN_SPECIFICATION.md)
- [applications/PORTAL_SPECIFICATION.md](applications/PORTAL_SPECIFICATION.md)
- [applications/PROVIDER_SPECIFICATION.md](applications/PROVIDER_SPECIFICATION.md)
- [applications/WEB_SPECIFICATION.md](applications/WEB_SPECIFICATION.md)
- [architecture/ARCHITECTURE_DECISIONS.md](architecture/ARCHITECTURE_DECISIONS.md)
- [architecture/INTEGRATION_MAP.md](architecture/INTEGRATION_MAP.md)
- [architecture/PACKAGE_SPECIFICATION.md](architecture/PACKAGE_SPECIFICATION.md)
- [architecture/PROJECT_STRUCTURE.md](architecture/PROJECT_STRUCTURE.md)
- [architecture/SYSTEM_ARCHITECTURE.md](architecture/SYSTEM_ARCHITECTURE.md)
- [database/DATABASE_SCHEMA.md](database/DATABASE_SCHEMA.md)
- [design/DESIGN_SYSTEM.md](design/DESIGN_SYSTEM.md)
- [design/UI_UX_GUIDELINES.md](design/UI_UX_GUIDELINES.md)
- [development/CODING_STANDARDS.md](development/CODING_STANDARDS.md)
- [development/CONFIGURATION.md](development/CONFIGURATION.md)
- [development/DEPLOYMENT_GUIDE.md](development/DEPLOYMENT_GUIDE.md)
- [development/DEVELOPMENT_GUIDE.md](development/DEVELOPMENT_GUIDE.md)
- [development/DEVELOPMENT_ROADMAP.md](development/DEVELOPMENT_ROADMAP.md)
- [development/PRODUCTION_OPERATIONS.md](development/PRODUCTION_OPERATIONS.md)
- [development/PRODUCT_ACCEPTANCE.md](development/PRODUCT_ACCEPTANCE.md)
- [development/TESTING_STRATEGY.md](development/TESTING_STRATEGY.md)
- [integrations/AI_ARCHITECTURE.md](integrations/AI_ARCHITECTURE.md)
- [integrations/INTEROPERABILITY.md](integrations/INTEROPERABILITY.md)
- [product/BUSINESS_RULES.md](product/BUSINESS_RULES.md)
- [product/PRODUCT_REQUIREMENTS.md](product/PRODUCT_REQUIREMENTS.md)
- [product/PRODUCT_VISION.md](product/PRODUCT_VISION.md)
- [product/USER_WORKFLOWS.md](product/USER_WORKFLOWS.md)
- [security/AUTHENTICATION.md](security/AUTHENTICATION.md)
- [security/AUTHORIZATION.md](security/AUTHORIZATION.md)
- [security/SECURITY_PRIVACY.md](security/SECURITY_PRIVACY.md)
- [verification/DOCUMENTATION_AUDIT.md](verification/DOCUMENTATION_AUDIT.md)
- [verification/IMPLEMENTATION_STATUS.md](verification/IMPLEMENTATION_STATUS.md)
- [verification/SOURCE_EVIDENCE.md](verification/SOURCE_EVIDENCE.md)

## Authority

Product vision and requirements define scope; route registry defines method/path; API contracts specify candidate payloads; database schema defines persistence targets; application specs define UI requirements. Security and release gates govern activation. Verification records distinguish earlier evidence from current claims. Where conflicts remain, log an ADR and resolve against real code and approved business policy, without silently dropping features.
