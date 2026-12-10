
export const SECCIONES_PRINCIPALES = {
  empleo: {
    id: "empleo",
    titulo: "Bolsas de Empleo",
    zonas: [
      {
        id: "empleo-locales",
        titulo: "Zonas Locales",
        items: [
          {
            id: "emp-mostoles",
            titulo: "Móstoles Emplea — Listado Directo de Ofertas de Empleo",
            url: "https://mostolesemplea.es/",
            tag: "Móstoles",
            entidad: "Móstoles Desarrollo (Agencia de Colocación)",
            descripcion:
              "Panel público con el listado activo de ofertas de empleo locales, referencia del puesto, requisitos y envío de candidatura por referencia a agenciadecolocacion@mostolesdesarrollo.es."
          },
          {
            id: "emp-alcorcon",
            titulo: "Alcorcón Emplea — Listado de Ofertas Activas (IMEPE)",
            url: "https://alcorconemplea.es/",
            tag: "Alcorcón",
            entidad: "IMEPE Alcorcón (Agencia de Colocación)",
            descripcion:
              "Listado en tiempo real de vacantes activas en Alcorcón y zona sur con código de referencia, tipo de contrato, jornada y fecha de actualización."
          },
          {
            id: "emp-getafe-alef",
            titulo: "ALEF Getafe — Portal de Ofertas de Empleo Activas",
            url: "https://gesempleo.alefgetafe.org/",
            tag: "Getafe",
            entidad: "Agencia Local de Empleo y Formación de Getafe",
            descripcion:
              "Acceso directo al listado de ofertas vigentes de la Agencia de Colocación de Getafe (requiere alta previa gratuita en su bolsa para inscribirse en las referencias)."
          },
          {
            id: "emp-getafe-sede",
            titulo: "Ayuntamiento de Getafe — Convocatorias de Empleo Público",
            url: "https://sede.getafe.es/sta/CarpetaPublic/doEvent?APP_CODE=STA&PAGE_CODE=PTS2_EMPLEO_EMPLEO",
            tag: "Getafe",
            entidad: "Sede Electrónica Ayto. Getafe",
            descripcion:
              "Tablón oficial de plazas públicas, concursos-oposición y bolsas municipales abiertas en Getafe."
          },
          {
            id: "emp-leganes-ofertas",
            titulo: "Agencia de Colocación de Leganés — Listado de Ofertas de Empleo",
            url: "https://www.gestionandote.com/es/agencia/leganes/ofertas",
            tag: "Leganés",
            entidad: "Ayuntamiento de Leganés (Centro Las Dehesillas)",
            descripcion:
              "Portal operativo donde se publican las ofertas de intermediación laboral gestionadas por la bolsa municipal de empleo de Leganés."
          },
          {
            id: "emp-leganes-bolsas",
            titulo: "Ayuntamiento de Leganés — Bolsas de Trabajo Municipales Vigentes",
            url: "https://www.leganes.org/bolsas-vigentes",
            tag: "Leganés",
            entidad: "Recursos Humanos Ayto. Leganés",
            descripcion:
              "Listado oficial de bolsas de trabajo públicas vigentes y estado de orden de llamamiento en el municipio de Leganés."
          }
        ]
      },
      {
        id: "empleo-nacionales",
        titulo: "Zonas Nacionales",
        items: [
          // Añade aquí bolsas de empleo, portales estatales, centros o empresas de ámbito nacional
        ]
      }
    ]
  },

  cursos: {
    id: "cursos",
    titulo: "Cursos y Formaciones",
    zonas: [
      {
        id: "cursos-locales",
        titulo: "Zonas Locales",
        items: [
          {
            id: "cam-oferta",
            titulo: "Buscador Oficial de Cursos FPE — Comunidad de Madrid (Vía Laboris)",
            url: "https://www.comunidad.madrid/empleo/oferta-formacion-profesional-empleo",
            tag: "Presencial / Teleformación",
            entidad: "Consejería de Economía, Hacienda y Empleo",
            descripcion:
              "Acceso directo a la herramienta Vía Laboris con toda la oferta gratuita de Certificados Profesionales y especialidades para desempleados y ocupados. Permite filtrar por municipio (Móstoles, Alcorcón, Getafe, Leganés), modalidad (presencial, teleformación o mixta) y familia profesional."
          },
          {
            id: "cam-ove",
            titulo: "Catálogo de Ofertas Formativas — Oficina Virtual de Empleo",
            url: "https://www.comunidad.madrid/empleo/tu-oficina-virtual-empleo",
            tag: "Presencial / Teleformación",
            entidad: "Oficina Virtual de Empleo CAM",
            descripcion:
              "Portal operativo para consultar acciones formativas abiertas y tramitar la preinscripción telemática directa mediante Cl@ve, Certificado Digital o IDentifica."
          },
          {
            id: "cam-prl",
            titulo: "Catálogo de Formación 2026 en Prevención de Riesgos Laborales (IRSST)",
            url: "https://www.comunidad.madrid/prevencion-riesgos-laborales/catalogo-formacion-2026",
            tag: "Presencial / Teleformación",
            entidad: "Instituto Regional de Seguridad y Salud en el Trabajo",
            descripcion:
              "Programación oficial gratuita de cursos técnicos y transversales de PRL en modalidad presencial y aula virtual con inscripción directa por fechas."
          },
          {
            id: "cam-emprendedores",
            titulo: "Programa de Formación a Personas Emprendedoras 2026-2027",
            url: "https://www.comunidad.madrid/empleo/programa-formacion-personas-emprendedoras-2026-2027",
            tag: "Presencial / Teleformación",
            entidad: "Comunidad de Madrid",
            descripcion:
              "Cursos gratuitos en Aula Virtual y presencial sobre gestión empresarial, planes de negocio y competencias digitales con tutorías individualizadas."
          },
          {
            id: "alef-campus",
            titulo: "Campus Virtual de Formación Gratuita — ALEF Getafe",
            url: "https://alefgetafe.accionesformativas.es/categorias/",
            tag: "Getafe",
            entidad: "Agencia Local de Empleo y Formación (Ayto. Getafe)",
            descripcion:
              "Catálogo directo por categorías de cursos online gratuitos (idiomas, ofimática, programación, administración) para mayores de 16 años empadronados en Getafe."
          },
          {
            id: "acad-colon",
            titulo: "Academia Colón Móstoles — Catálogo de Cursos Gratuitos Subvencionados",
            url: "https://academiacolonmostoles.es/formacion-gratuita-mostoles/",
            tag: "Móstoles",
            entidad: "Academia Colón (C/ Libertad 37 y Av. Alcalde de Móstoles)",
            descripcion:
              "Listado filtrado de Certificados Profesionales y especialidades SEPE/CAM en Móstoles (Presencial, Aula Virtual y Teleformación) para desempleados, ocupados y autónomos."
          },
          {
            id: "acad-zarzaquemada",
            titulo: "Formación Zarzaquemada — Cursos Subvencionados Presenciales y Online",
            url: "https://formacionzarzaquemada.com/",
            tag: "Leganés",
            entidad: "Formación Zarzaquemada (Leganés)",
            descripcion:
              "Oferta formativa gratuita en administración, comercio, logística y competencias digitales con centros presenciales en Leganés y convocatoria nacional online."
          },
          {
            id: "acad-adams",
            titulo: "ADAMS Formación — Buscador de Cursos Gratuitos en Madrid",
            url: "https://www.adams.es/cursos/cursos-gratuitos/madrid/",
            tag: "Presencial / Teleformación",
            entidad: "ADAMS Formación Madrid",
            descripcion:
              "Listado directo de cursos 100% subvencionados por la Comunidad de Madrid y el SEPE en Big Data, IA, Excel avanzado, contabilidad y certificados de administración."
          },
          {
            id: "acad-femxa",
            titulo: "Cursos Femxa — Oferta Subvencionada SEPE en Comunidad de Madrid",
            url: "https://www.cursosfemxa.es/cursos-sepe-madrid",
            tag: "Presencial / Teleformación",
            entidad: "Grupo Femxa",
            descripcion:
              "Catálogo activo de formación gratuita online y presencial en Madrid por sectores (Informática, Gestión Administrativa, Comercio, Logística y Docencia FPE)."
          }
        ]
      },
      {
        id: "cursos-nacionales",
        titulo: "Zonas Nacionales",
        items: [
          {
            id: "fundae-buscador",
            titulo: "Buscador de Cursos Subvencionados — Experiencia FUNDAE",
            url: "https://experienciafundae.es/busca-un-curso",
            tag: "Online / Estatal",
            entidad: "FUNDAE / SEPE",
            descripcion:
              "Buscador estatal centralizado con más de 2.100 cursos 100% gratuitos financiados con fondos públicos (incluye convocatorias estatales, eFundae, Digitalízate y becas Google/IBM)."
          },
          {
            id: "sepe-centros",
            titulo: "Buscador Oficial de Centros y Especialidades Formativas del SEPE",
            url: "https://coeestatal.sepe.es/coe-estatal/servicios/servicio-red/buscador-centros-entidades-formacion.html",
            tag: "Online / Estatal",
            entidad: "Servicio Público de Empleo Estatal (SEPE)",
            descripcion:
              "Localizador oficial para encontrar entidades acreditadas y acciones formativas por código de especialidad, ocupación o provincia en todo el territorio nacional."
          },
          {
            id: "fundae-microcreditos",
            titulo: "Convocatoria Abierta de Microcréditos y Formación Digital — FUNDAE",
            url: "https://www.fundae.es/convocatorias/plazo-de-solicitud-abierto/microcreditos",
            tag: "Online / Estatal",
            entidad: "FUNDAE",
            descripcion:
              "Listado de entidades y programas subvencionados con plazo abierto en competencias digitales, SAP, nube e inteligencia artificial."
          },
          {
            id: "sepe-igualdad",
            titulo: "Escuela Virtual de Igualdad — Catálogo de Cursos Gratuitos",
            url: "https://coeestatal.sepe.es/coe-estatal/servicios/servicio-red/Escuela-Virtual-de-Igualdad-.html",
            tag: "Online / Estatal",
            entidad: "Instituto de las Mujeres / Red COE SEPE",
            descripcion:
              "Acceso directo a formación online certificada en igualdad de oportunidades aplicada al ámbito laboral y recursos humanos."
          },
          {
            id: "acad-aspasia",
            titulo: "Grupo Aspasia — Catálogo de Cursos Gratuitos Online y Presenciales",
            url: "https://grupoaspasia.com/nuestros-cursos/",
            tag: "Online / Estatal",
            entidad: "Grupo Aspasia",
            descripcion:
              "Buscador con matrícula abierta todo el año para cursos subvencionados en modalidad Aula Virtual, teleformación y presencial por comunidades."
          }
        ]
      }
    ]
  }
};