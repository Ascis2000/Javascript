
export const SECCIONES_PRINCIPALES = {
  empleo: {
    id: "empleo",
    titulo: "Bolsas de Empleo",
    bloques: [
      {
        id: "empleo-local-centro",
        ambito: "Zonas Locales",
        zona: "Comunidad / Madrid Centro",
        items: [
          {
            id: "emp-cam-ove",
            titulo: "Buscador de Ofertas de Empleo — Oficina Virtual CAM",
            url: "https://oficinavirtualempleo.comunidad.madrid/AreaPublica/Ofertas/",
            tag: "Comunidad / Madrid Centro",
            entidad: "Comunidad de Madrid",
            descripcion: "Ofertas activas gestionadas por las Oficinas de Empleo de toda la región, filtrables por ocupación y localidad."
          },
          {
            id: "emp-cam-bolsas",
            titulo: "Bolsas de Empleo Temporal (Administración y Servicios)",
            url: "https://www.comunidad.madrid/empleo/bolsas-empleo-temporal-administracion-servicios",
            tag: "Comunidad / Madrid Centro",
            entidad: "Comunidad de Madrid",
            descripcion: "Listas de espera y bolsas temporales de personal funcionario y laboral en la Administración autonómica."
          },
          {
            id: "emp-cam-sede",
            titulo: "Buscador de Bolsas de Empleo — Sede Electrónica CAM",
            url: "https://sede.comunidad.madrid/bolsa-empleo",
            tag: "Comunidad / Madrid Centro",
            entidad: "Administración Digital CAM",
            descripcion: "Consulta directa del estado y tramitación de bolsas de trabajo abiertas en la Comunidad de Madrid."
          },
          {
            id: "emp-cam-publico",
            titulo: "Portal de Empleo Público — Comunidad de Madrid",
            url: "https://www.comunidad.madrid/empleo/empleo-publico",
            tag: "Comunidad / Madrid Centro",
            entidad: "Comunidad de Madrid",
            descripcion: "Acceso a convocatorias de Administración, Educación, Sanidad (SERMAS), Justicia y empresas públicas."
          },
          {
            id: "emp-ayto-madrid",
            titulo: "Salta Empleo — Agencia para el Empleo de Madrid",
            url: "https://saltaempleo.madrid.es/",
            tag: "Comunidad / Madrid Centro",
            entidad: "Ayuntamiento de Madrid",
            descripcion: "Portal de intermediación laboral, ofertas activas y programas formativos de la Agencia para el Empleo."
          },
          {
            id: "emp-sne-madrid",
            titulo: "Ofertas Difundidas en Madrid — Sistema Nacional de Empleo",
            url: "https://www.sistemanacionalempleo.es/OfertaDifusionWEB/busquedaOfertas.do?modo=continuar&provincia=28&botonNavegacion=Enviar",
            tag: "Comunidad / Madrid Centro",
            entidad: "SEPE / Servicios Públicos",
            descripcion: "Listado oficial de ofertas públicas difundidas en la provincia de Madrid por los servicios de empleo."
          }
        ]
      },
      {
        id: "empleo-local-sur",
        ambito: "Zonas Locales",
        zona: "Zona Sur",
        items: [
          {
            id: "emp-mostoles",
            titulo: "Móstoles Emplea — Listado Directo de Ofertas",
            url: "https://mostolesemplea.es/",
            tag: "Zona Sur",
            entidad: "Móstoles Desarrollo",
            descripcion: "Ofertas activas de la Agencia de Colocación de Móstoles con referencia del puesto y requisitos."
          },
          {
            id: "emp-alcorcon",
            titulo: "Alcorcón Emplea — Ofertas Activas (IMEPE)",
            url: "https://alcorconemplea.es/",
            tag: "Zona Sur",
            entidad: "IMEPE Alcorcón",
            descripcion: "Vacantes vigentes en Alcorcón y entorno con código de referencia, tipo de contrato y jornada."
          },
          {
            id: "emp-getafe-alef",
            titulo: "ALEF Getafe — Portal de Ofertas de Empleo",
            url: "https://gesempleo.alefgetafe.org/",
            tag: "Zona Sur",
            entidad: "Agencia Local de Empleo Getafe",
            descripcion: "Ofertas vigentes de la Agencia de Colocación de Getafe para candidatos inscritos en su bolsa."
          },
          {
            id: "emp-getafe-sede",
            titulo: "Ayuntamiento de Getafe — Empleo Público y Bolsas",
            url: "https://sede.getafe.es/sta/CarpetaPublic/doEvent?APP_CODE=STA&PAGE_CODE=PTS2_EMPLEO_EMPLEO",
            tag: "Zona Sur",
            entidad: "Ayuntamiento de Getafe",
            descripcion: "Tablón oficial de plazas públicas, procesos selectivos y bolsas municipales de Getafe."
          },
          {
            id: "emp-leganes-ofertas",
            titulo: "Agencia de Colocación de Leganés — Ofertas",
            url: "https://www.gestionandote.com/es/agencia/leganes/ofertas",
            tag: "Zona Sur",
            entidad: "Ayuntamiento de Leganés",
            descripcion: "Ofertas de intermediación laboral gestionadas por el servicio municipal de empleo de Leganés."
          },
          {
            id: "emp-leganes-bolsas",
            titulo: "Ayuntamiento de Leganés — Bolsas Vigentes",
            url: "https://www.leganes.org/bolsas-vigentes",
            tag: "Zona Sur",
            entidad: "Ayuntamiento de Leganés",
            descripcion: "Listado oficial de bolsas de trabajo municipales vigentes y estado de llamamientos."
          }
        ]
      },
      {
        id: "empleo-local-este",
        ambito: "Zonas Locales",
        zona: "Zona Este / Henares",
        items: [
          {
            id: "emp-alcala-portal",
            titulo: "Alcalá Desarrollo — Portal de Ofertas de Empleo",
            url: "https://ofertasdeempleo.ayto-alcaladehenares.es/",
            tag: "Zona Este / Henares",
            entidad: "Ayuntamiento de Alcalá de Henares",
            descripcion: "Buscador municipal de vacantes en Alcalá de Henares y el Corredor del Henares."
          },
          {
            id: "emp-alcala-info",
            titulo: "Alcalá Desarrollo — Listado y Requisitos de Inscripción",
            url: "https://alcaladesarrollo.ayto-alcaladehenares.es/empleo/ofertas-de-empleo/",
            tag: "Zona Este / Henares",
            entidad: "Alcalá Desarrollo",
            descripcion: "Tabla actualizada de referencias de empleo y acceso al registro de demandantes."
          },
          {
            id: "emp-coslada",
            titulo: "Bolsa de Empleo — Ayuntamiento de Coslada",
            url: "https://bolsaempleo.ayto-coslada.es/",
            tag: "Zona Este / Henares",
            entidad: "Ayuntamiento de Coslada",
            descripcion: "Ofertas activas de empleo en Coslada y entorno logístico e industrial del Henares."
          },
          {
            id: "emp-catfa-agencia",
            titulo: "Agencia de Colocación CATFA — Corredor del Henares",
            url: "https://catfaformacion.com/agencia-colocacion",
            tag: "Zona Este / Henares",
            entidad: "CATFA Formación y Empleo",
            descripcion: "Intermediación laboral gratuita con centros en Torrejón, Alcalá, Coslada y Mejorada."
          }
        ]
      },
      {
        id: "empleo-local-norte",
        ambito: "Zonas Locales",
        zona: "Zona Norte",
        items: [
          {
            id: "emp-alcobendas",
            titulo: "Bolsa de Empleo Municipal — Ayuntamiento de Alcobendas",
            url: "https://www.alcobendas.org/es/temas/empresas-comercio-empleo/empleo",
            tag: "Zona Norte",
            entidad: "Ayuntamiento de Alcobendas",
            descripcion: "Acceso a la Agencia de Colocación municipal, Club de Empleo y ofertas públicas de Alcobendas."
          },
          {
            id: "emp-ssreyes",
            titulo: "Ofertas y Bolsa de Empleo — San Sebastián de los Reyes",
            url: "https://www.ssreyes.org/ofertas-de-empleo",
            tag: "Zona Norte",
            entidad: "Ayuntamiento de S.S. de los Reyes",
            descripcion: "Bolsa de empleo municipal permanente y convocatorias abiertas en San Sebastián de los Reyes."
          },
          {
            id: "emp-trescantos",
            titulo: "Agencia de Colocación — Ayuntamiento de Tres Cantos",
            url: "https://www.gestionandote.com/es/agencia/trescantos",
            tag: "Zona Norte",
            entidad: "Ayuntamiento de Tres Cantos",
            descripcion: "Portal municipal de intermediación laboral para candidatos y empresas de Tres Cantos."
          },
          {
            id: "emp-colmenar",
            titulo: "Empleo Público y Bolsas — Ayuntamiento de Colmenar Viejo",
            url: "https://colmenarviejo.com/ayuntamiento/administracion/empleo-publico-y-oposiciones",
            tag: "Zona Norte",
            entidad: "Ayuntamiento de Colmenar Viejo",
            descripcion: "Convocatorias de empleo público, listas de espera y bolsas de trabajo de Colmenar Viejo."
          }
        ]
      },
      {
        id: "empleo-local-oeste",
        ambito: "Zonas Locales",
        zona: "Zona Oeste",
        items: [
          {
            id: "emp-pozuelo",
            titulo: "Agencia de Colocación — Ayuntamiento de Pozuelo de Alarcón",
            url: "https://www.pozuelodealarcon.org/empleo-y-empresas/empleo/agencia-autorizada-de-colocacion/personas/consultar-ofertas-de-la-agencia-de-colocacion",
            tag: "Zona Oeste",
            entidad: "Ayuntamiento de Pozuelo de Alarcón",
            descripcion: "Consulta de ofertas de empleo gestionadas por la Agencia Autorizada de Colocación de Pozuelo."
          },
          {
            id: "emp-lasrozas",
            titulo: "Agencia de Colocación y Empleo — Ayuntamiento de Las Rozas",
            url: "https://www.lasrozas.es/hacienda-economia-y-empleo/Empleo",
            tag: "Zona Oeste",
            entidad: "Ayuntamiento de Las Rozas",
            descripcion: "Acceso a la agencia de colocación municipal, talleres de empleo y convocatorias de Las Rozas."
          },
          {
            id: "emp-boadilla",
            titulo: "Portal de Empleo SILBO — Ayuntamiento de Boadilla del Monte",
            url: "https://silbo.aytoboadilla.org/",
            tag: "Zona Oeste",
            entidad: "Ayuntamiento de Boadilla del Monte",
            descripcion: "Plataforma oficial de intermediación laboral entre empresas y demandantes en Boadilla del Monte."
          },
          {
            id: "emp-majadahonda",
            titulo: "Empleo Público y Bolsas — Ayuntamiento de Majadahonda",
            url: "https://sede.majadahonda.org/portal/tablonVirtual.do?subseccion=01AYTOMAJ-EP&opc_id=175&pes_cod=-2&ent_id=2&idioma=11",
            tag: "Zona Oeste",
            entidad: "Ayuntamiento de Majadahonda",
            descripcion: "Tablón oficial de bolsas de trabajo temporales y procesos selectivos de Majadahonda."
          }
        ]
      },
      {
        id: "empleo-nacional",
        ambito: "Zonas Nacionales",
        zona: "Nacional",
        items: [
          {
            id: "emp-empleate",
            titulo: "Portal Único de Empleo Empléate (SEPE / Ministerio)",
            url: "https://coeestatal.sepe.es/coe-estatal/servicios/servicio-red/empleate.html",
            tag: "Nacional",
            entidad: "Servicio Público de Empleo Estatal",
            descripcion: "Acceso oficial al portal estatal que agrupa ofertas de los servicios públicos y portales colaboradores."
          },
          {
            id: "emp-agencias-sne",
            titulo: "Directorio Oficial de Agencias de Colocación (Madrid / España)",
            url: "https://www.sistemanacionalempleo.es/AgenciasColocacion_WEB/consultarAgenciasColocacion.do?idComunidadAmbito=13&modo=mostrarAgencias&origen=listado",
            tag: "Nacional",
            entidad: "Sistema Nacional de Empleo",
            descripcion: "Listado oficial de agencias de colocación autorizadas con actividad de intermediación laboral."
          }
        ]
      }
    ]
  },

  cursos: {
    id: "cursos",
    titulo: "Cursos y Formaciones",
    bloques: [
      {
        id: "cursos-local-centro",
        ambito: "Zonas Locales",
        zona: "Comunidad / Madrid Centro",
        items: [
          {
            id: "cur-vialaboris",
            titulo: "Buscador Oficial de Cursos FPE — Vía Laboris (CAM)",
            url: "https://vialaboris.comunidad.madrid/Formacion/",
            tag: "Comunidad / Madrid Centro",
            entidad: "Comunidad de Madrid",
            descripcion: "Buscador oficial de Certificados Profesionales y especialidades gratuitas filtrable por municipio y modalidad."
          },
          {
            id: "cur-cam-formacion",
            titulo: "Portal de Formación para el Empleo — Comunidad de Madrid",
            url: "https://www.comunidad.madrid/empleo/formacion-empleo",
            tag: "Comunidad / Madrid Centro",
            entidad: "Comunidad de Madrid",
            descripcion: "Información oficial sobre cursos gratuitos, certificados profesionales y relación de centros acreditados en la región."
          },
          {
            id: "cur-cmice",
            titulo: "Red de Centros Madrileños de Innovación y Capacitación (CMICE)",
            url: "https://www.comunidad.madrid/empleo/red-centros-madrilenos-innovacion-capacitacion-empleo",
            tag: "Comunidad / Madrid Centro",
            entidad: "Comunidad de Madrid (Centros Públicos)",
            descripcion: "Red de centros públicos de referencia en TIC, Aeronáutica, Finanzas, Edificación y Climatización."
          },
          {
            id: "cur-campusfp-cam",
            titulo: "Campus FP — Directorio Oficial de Formación Profesional",
            url: "https://www.comunidad.madrid/educacion/campus-fp",
            tag: "Comunidad / Madrid Centro",
            entidad: "Consejería de Educación CAM",
            descripcion: "Mapa oficial de centros públicos y concertados de Grado Básico, Medio, Superior y especialización."
          },
          {
            id: "cur-cifp-madrid",
            titulo: "Centros Integrados de FP en Madrid — TodoFP",
            url: "https://www.todofp.es/sobre-fp/informacion-general/centros-integrados/nuevos-centros/ambito-territorial/madrid.html",
            tag: "Comunidad / Madrid Centro",
            entidad: "Ministerio de Educación / CAM",
            descripcion: "Relación oficial de Centros Integrados de Formación Profesional públicos en la Comunidad de Madrid."
          },
          {
            id: "cur-salta-madrid",
            titulo: "Programas de Formación — Agencia para el Empleo de Madrid",
            url: "https://saltaempleo.madrid.es/empleo-formacion/programas-formacion/",
            tag: "Comunidad / Madrid Centro",
            entidad: "Ayuntamiento de Madrid",
            descripcion: "Cursos gratuitos e itinerarios formativos municipales en oficios, digitalización, hostelería y cuidados."
          },
          {
            id: "cur-adams",
            titulo: "ADAMS Formación — Cursos Subvencionados en Madrid",
            url: "https://www.adams.es/cursos/cursos-gratuitos/madrid/",
            tag: "Comunidad / Madrid Centro",
            entidad: "ADAMS Formación (Centro Privado Acreditado)",
            descripcion: "Cursos 100% gratuitos subvencionados por CAM y SEPE en administración, informática e idiomas."
          },
          {
            id: "cur-femxa",
            titulo: "Cursos Femxa — Oferta Gratuita en Comunidad de Madrid",
            url: "https://www.cursosfemxa.es/cursos-gratuitos-trabajadores-desempleados/madrid",
            tag: "Comunidad / Madrid Centro",
            entidad: "Grupo Femxa (Centro Privado Acreditado)",
            descripcion: "Catálogo activo de formación subvencionada online y presencial para trabajadores y desempleados."
          },
          {
            id: "cur-tomillo",
            titulo: "Fundación Tomillo — Formación Profesional Especializada",
            url: "https://tomillo.org/formacion/",
            tag: "Comunidad / Madrid Centro",
            entidad: "Fundación Tomillo (Madrid)",
            descripcion: "Programas gratuitos de formación técnica y certificados profesionales con orientación e intermediación."
          },
          {
            id: "cur-adf",
            titulo: "ADF Formación — Cursos Gratuitos para el Empleo",
            url: "https://adf-formacion.es/",
            tag: "Comunidad / Madrid Centro",
            entidad: "ADF Formación (Centro Privado Acreditado)",
            descripcion: "Certificados de profesionalidad y especialidades en aula virtual y presencial en Madrid."
          },
          {
            id: "cur-torralba",
            titulo: "Torralba Formación — Cursos Subvencionados en Madrid",
            url: "https://www.torralbaformacion.com/cursos-gratuitos-en-madrid/",
            tag: "Comunidad / Madrid Centro",
            entidad: "Torralba Formación (Centro Privado Acreditado)",
            descripcion: "Oferta gratuita en modalidad presencial, aula virtual y teleformación para ocupados y desempleados."
          }
        ]
      },
      {
        id: "cursos-local-sur",
        ambito: "Zonas Locales",
        zona: "Zona Sur",
        items: [
          {
            id: "cur-colon-mostoles",
            titulo: "Academia Colón Móstoles — Cursos Gratuitos Subvencionados",
            url: "https://academiacolonmostoles.es/formacion-gratuita-mostoles/",
            tag: "Zona Sur",
            entidad: "Academia Colón (Móstoles)",
            descripcion: "Certificados profesionales y especialidades SEPE/CAM en Móstoles (presencial, aula virtual y online)."
          },
          {
            id: "cur-cgm-sur",
            titulo: "Cursos Gratuitos Madrid — Sedes Alcorcón y Móstoles",
            url: "https://cursosgratuitosmadrid.com/cursos-desempleados/",
            tag: "Zona Sur",
            entidad: "Cursos Gratuitos Madrid (Alcorcón / Móstoles)",
            descripcion: "Certificados de profesionalidad y cursos presenciales subvencionados con aulas en Alcorcón y Móstoles."
          },
          {
            id: "cur-accion-alcorcon",
            titulo: "Acción Laboral Alcorcón — Formación Subvencionada",
            url: "https://formacion.accionlaboral.com/cursos-gratuitos-madrid/",
            tag: "Zona Sur",
            entidad: "Acción Laboral (Alcorcón)",
            descripcion: "Cursos gratuitos para desempleados y ocupados en programación, IA, ofimática y atención sociosanitaria."
          },
          {
            id: "cur-aspasia-alcorcon",
            titulo: "Grupo Aspasia — Centro de Alcorcón",
            url: "https://grupoaspasia.com/centro/alcorcon/",
            tag: "Zona Sur",
            entidad: "Grupo Aspasia (Alcorcón)",
            descripcion: "Catálogo local de cursos 100% subvencionados en múltiples áreas en la sede de Avda. Pablo Iglesias."
          },
          {
            id: "cur-cftic-getafe",
            titulo: "CFTIC Getafe — Centro de Formación en TIC",
            url: "https://cftic.centrosdeformacion.empleo.madrid.org/",
            tag: "Zona Sur",
            entidad: "Comunidad de Madrid",
            descripcion: "Centro público de referencia en Tecnologías de la Información y las Comunicaciones en Getafe (C/ Arcas del Agua, 2)."
          },
          {
            id: "cur-alef-getafe",
            titulo: "Formación y Campus Virtual — ALEF Getafe",
            url: "https://www.alefgetafe.org/formacion/",
            tag: "Zona Sur",
            entidad: "Ayuntamiento de Getafe",
            descripcion: "Programa municipal de cursos gratuitos y acceso al Campus Virtual ALEF para empleo y recualificación."
          },
          {
            id: "cur-fsi-getafe",
            titulo: "FSI Formación — Cursos y Certificados Profesionales en Getafe",
            url: "https://fsiformacion.com/",
            tag: "Zona Sur",
            entidad: "FSI Formación (Getafe)",
            descripcion: "Centro acreditado por la Comunidad de Madrid para cursos presenciales, a distancia y certificados profesionales."
          },
          {
            id: "cur-zarzaquemada",
            titulo: "Formación Zarzaquemada — Cursos Subvencionados",
            url: "https://formacionzarzaquemada.com/",
            tag: "Zona Sur",
            entidad: "Formación Zarzaquemada (Leganés)",
            descripcion: "Formación gratuita presencial en Leganés y teleformación en administración, comercio y logística."
          }
        ]
      },
      {
        id: "cursos-local-este",
        ambito: "Zonas Locales",
        zona: "Zona Este / Henares",
        items: [
          {
            id: "cur-cfd-san-blas",
            titulo: "Centro de Formación Digital San Blas (CAM)",
            url: "https://www.comunidad.madrid/centros/centro-formacion-digital-san-blas",
            tag: "Zona Este / Henares",
            entidad: "Comunidad de Madrid",
            descripcion: "Centro público de formación digital en el distrito de San Blas-Canillejas (C/ Arcos de Jalón, 15)."
          },
          {
            id: "cur-catfa-henares",
            titulo: "CATFA Formación — Cursos Subvencionados Corredor del Henares",
            url: "https://catfaformacion.com/formacion-subvencionada",
            tag: "Zona Este / Henares",
            entidad: "CATFA (Torrejón, Alcalá, Coslada, Mejorada)",
            descripcion: "Certificados profesionales y especialidades gratuitas en industria, electricidad, sanidad y administración."
          },
          {
            id: "cur-coslada-desarrollo",
            titulo: "Formación para el Empleo — Coslada Desarrollo",
            url: "https://www.cosladadesarrollo.es/es/seccion/ver/formacion-para-el-empleo",
            tag: "Zona Este / Henares",
            entidad: "Ayuntamiento de Coslada",
            descripcion: "Programas municipales gratuitos de activación profesional y orientación laboral en Coslada."
          }
        ]
      },
      {
        id: "cursos-local-norte",
        ambito: "Zonas Locales",
        zona: "Zona Norte",
        items: [
          {
            id: "cur-cf-alcobendas",
            titulo: "Centro de Formación e Inserción Laboral — Alcobendas",
            url: "https://www.cfalcobendas.org/oferta-formativa/",
            tag: "Zona Norte",
            entidad: "Ayuntamiento de Alcobendas",
            descripcion: "Cursos gratuitos cofinanciados por la Comunidad de Madrid en automoción, imagen, medioambiente y TIC."
          },
          {
            id: "cur-cafd-alcobendas",
            titulo: "Centro Asociado de Formación Digital — Alcobendas",
            url: "https://cafdalcobendas.centrosdeformacion.empleo.madrid.org/inscripcion",
            tag: "Zona Norte",
            entidad: "Comunidad de Madrid / EducaMadrid",
            descripcion: "Inscripción directa a cursos gratuitos especializados en competencias digitales en Alcobendas."
          },
          {
            id: "cur-cas-training-alcobendas",
            titulo: "CAS Training — Convocatorias de Formación Subvencionada",
            url: "https://cursoscastraining.es/convocatorias/",
            tag: "Zona Norte",
            entidad: "CAS Training (Alcobendas)",
            descripcion: "Convocatorias de cursos gratuitos subvencionados y certificados profesionales con presencia en Alcobendas y Comunidad de Madrid."
          },
          {
            id: "cur-ssreyes",
            titulo: "Formación para el Empleo — San Sebastián de los Reyes",
            url: "https://www.ssreyes.org/formaci%C3%B3n-para-el-empleo",
            tag: "Zona Norte",
            entidad: "Ayuntamiento de S.S. de los Reyes",
            descripcion: "Programas municipales de formación ocupacional y talleres de empleo en San Sebastián de los Reyes."
          },
          {
            id: "cur-trescantos",
            titulo: "Cursos Municipales — Ayuntamiento de Tres Cantos",
            url: "https://www.gestionandote.com/es/agencia/trescantos/formacion",
            tag: "Zona Norte",
            entidad: "Ayuntamiento de Tres Cantos",
            descripcion: "Oferta local de formación para la mejora de la empleabilidad e idiomas en Tres Cantos."
          }
        ]
      },
      {
        id: "cursos-local-oeste",
        ambito: "Zonas Locales",
        zona: "Zona Oeste",
        items: [
          {
            id: "cur-pozuelo",
            titulo: "Formación para el Empleo — Ayuntamiento de Pozuelo",
            url: "https://www.pozuelodealarcon.org/empleo-y-empresas/empleo/formacion-para-el-empleo",
            tag: "Zona Oeste",
            entidad: "Ayuntamiento de Pozuelo de Alarcón",
            descripcion: "Oferta formativa municipal, talleres de orientación y programas digitales en Pozuelo de Alarcón."
          },
          {
            id: "cur-lasrozas",
            titulo: "Formación para el Empleo — Las Rozas Next",
            url: "https://lasrozasnext.org/formacion-para-el-empleo-y-emprendimiento/",
            tag: "Zona Oeste",
            entidad: "Ayuntamiento de Las Rozas",
            descripcion: "Talleres prácticos, capacitación tecnológica y formación para el empleo en Las Rozas."
          },
          {
            id: "cur-boadilla",
            titulo: "Escuela Virtual y Formación — Boadilla del Monte",
            url: "https://www.ayuntamientoboadilladelmonte.org/tu-ayuntamiento/servicios-y-areas-municipales/formacion",
            tag: "Zona Oeste",
            entidad: "Ayuntamiento de Boadilla del Monte",
            descripcion: "Cursos municipales y escuela virtual gratuita para vecinos de Boadilla del Monte."
          },
          {
            id: "cur-aspasia-pozuelo",
            titulo: "Grupo Aspasia — Centro de Pozuelo de Alarcón",
            url: "https://grupoaspasia.com/centro/pozuelo-de-alarcon/",
            tag: "Zona Oeste",
            entidad: "Grupo Aspasia (Pozuelo)",
            descripcion: "Cursos 100% subvencionados para desempleados y trabajadores en la sede de Pozuelo de Alarcón."
          }
        ]
      },
      {
        id: "cursos-nacional",
        ambito: "Zonas Nacionales",
        zona: "Nacional",
        items: [
          {
            id: "cur-fundae-buscador",
            titulo: "Buscador de Cursos Subvencionados — Experiencia Fundae",
            url: "https://experienciafundae.es/busca-un-curso",
            tag: "Nacional",
            entidad: "FUNDAE / SEPE",
            descripcion: "Buscador estatal centralizado con miles de cursos gratuitos, Digitalízate y becas tecnológicas."
          },
          {
            id: "cur-sepe-centros",
            titulo: "Buscador Oficial de Centros y Especialidades — SEPE",
            url: "https://coeestatal.sepe.es/coe-estatal/servicios/servicio-red/buscador-centros-entidades-formacion.html",
            tag: "Nacional",
            entidad: "Servicio Público de Empleo Estatal",
            descripcion: "Localizador oficial de entidades acreditadas y especialidades formativas en toda España."
          },
          {
            id: "cur-sepe-igualdad",
            titulo: "Escuela Virtual de Igualdad — Catálogo Estatal",
            url: "https://coeestatal.sepe.es/coe-estatal/servicios/servicio-red/Escuela-Virtual-de-Igualdad-.html",
            tag: "Nacional",
            entidad: "Instituto de las Mujeres / SEPE",
            descripcion: "Formación online certificada y gratuita en igualdad aplicada al ámbito laboral y RR.HH."
          },
          {
            id: "cur-euroformac",
            titulo: "Grupo Euroformac — Cursos Gratuitos Estatales",
            url: "https://cursosgratuitos.grupoeuroformac.com/",
            tag: "Nacional",
            entidad: "Grupo Euroformac",
            descripcion: "Catálogo nacional de formación subvencionada online y presencial para trabajadores y desempleados."
          },
          {
            id: "cur-miscursosyformacion",
            titulo: "MisCursosYFormación — Cursos Gratuitos Subvencionados",
            url: "https://miscursosyformacion.com/cursos-gratis/",
            tag: "Nacional",
            entidad: "Core Networks / Formación Subvencionada",
            descripcion: "Catálogo estatal de cursos gratuitos y certificados profesionales subvencionados (online y presencial)."
          },
          {
            id: "cur-formacionypersonas",
            titulo: "Formación y Personas — Certificados y Cursos Subvencionados",
            url: "https://formacionypersonas.com/certificados/",
            tag: "Nacional",
            entidad: "Formación y Personas",
            descripcion: "Formación subvencionada estatal y autonómica con catálogo de certificados de profesionalidad completos o modulares."
          },
          {
            id: "cur-formalba",
            titulo: "Formalba — Cursos Subvencionados y Certificados Profesionales",
            url: "https://formalba.es/",
            tag: "Nacional",
            entidad: "Formalba",
            descripcion: "Catálogo de cursos gratuitos en administración, comercio, energía, artes gráficas, logística y certificados profesionales."
          }
        ]
      }
    ]
  }
};