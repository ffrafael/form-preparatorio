// Form integração com o Salesforce 
// version: 1.0 20220926
// version: 2.0 20221216 - Preparação para substituição da Insider TAG nas LPs info.medcel & Genesis
// version: 3.0 20220215 - Captura de params UTM cookie
// version: 4.0 20240124 - Inclusão Tratamento Campo com DDI
// version: 5.0 20250225 - Line 182 - Mudança da data para 01-01 ao invés de 01-02
// version: 6.0 20260212 - Adição de envio paralelo para Segment (analytics.js)

function serverSideForms(formId) {
    const fieldsConfig = {
        formId: formId, //Deve ser informado somente se existir mais de um form na página.
        nomeId: 'nome',
        emailId: 'email',
        mobilePhoneId: 'celular',
        mobilePhoneDDIId: 'celularddi',
        profissaoId: 'profissao',
        dataFormaturaId: 'anoformacao',
        interesseId: 'interesse',
        //Novos campos Unbounce
        dtnascId: 'dtnasc',
        generoId: 'genero',
        cpfId: 'cpf',
        faculdadeformacaoId: 'faculdadeformacao', // Obrigatório respeitar o ID do Salesforce
        listaesperafaculId: 'listaesperafacul',
        siglaufId: 'siglauf',
        jornadainboundId: 'jornadainbound',
        origemId: 'origem',
        subOrigemId: 'suborigem',
        outrasOrigensId: 'outrasorigens',
        observacoesId: 'observacoes',
        cpfIndicanteId: 'cpfindicante',
        // 20230706 - Novos campos Medcel
        dataProgOpp: 'dataprogopp',  // Data programa criação da oportundiade 06_07_2023
        procPreValid: 'procprevalid', // Processamento Pré-Validação 06_07_2023
        //Campos para eventos Insider
        dataeventoId: 'dataevento',
        nomeeventoId: 'nomeevento',
        localeventoId: 'localevento',
        escolhacursoId: 'escolhacurso',
        faculdadeinteresseId: 'faculdadeinteresse',
        pretendefazerprovaId: 'pretendefazerprova',
        anoprovaId: 'anoprova'
    };

    const profissaoList = [
        { value: '', text: 'Área de atuação' }, // Primeiro elemento vazio
        { value: 'Médico especialista', text: 'Médico especialista' },
        { value: 'Médico generalista', text: 'Médico generalista' },
        { value: 'Estudante medicina 1º ao 4º ano', text: 'Estudante medicina 1º ao 4º ano' },
        { value: 'Estudante medicina 5º ou 6º ano', text: 'Estudante medicina 5º ou 6º ano' },
        { value: 'Outras profissões da saúde', text: 'Outras profissões da saúde' },
        { value: 'Profissão não relacionada à saúde', text: 'Profissão não relacionada à saúde' }
    ];

    const originConfig = {
        vertical: 'Preparatório', // 'Graduação', 'Pós-Graduação', 'Preparatório'
        origem: 'Marketing Digital',
        subOrigem: 'Ação Pontual',
        outrasOrigens: '',
        observacoes: '',
        unidade: 'Medcel',
        filial: 'Medcel',
        classificacaoInteracao: '',
        descricaoInteracao: '',
        faculdadeFormacaoId: '',
        scoreInteracao: '',
        eventoInsider: 'form_send_lead',
        environmentSf: 'PRD',
        recordTypeId: '012Ia0000004HadIAE',
        serverEvent: 'insertLead',
        gtmServerPreview: ''
    };

    const urlMedcel = 'https://metrics.medcel.com.br/leadprocess';

    const formSelected = (!checkElement('#' + fieldsConfig.formId)) ?
        document.querySelectorAll('form')[0] : checkElement('#' + fieldsConfig.formId);

    if (!formSelected) {
        console.log('Nenhum formulário encontrado');
        return false;
    }

    const nomeSelected = checkElement('#' + fieldsConfig.nomeId);
    const telSelected = checkElement('#' + fieldsConfig.mobilePhoneId);
    const telDDISelected = checkElement('#' + fieldsConfig.mobilePhoneDDIId);
    const emailSelected = checkElement('#' + fieldsConfig.emailId);
    const profissaoSelected = checkElement('#' + fieldsConfig.profissaoId);
    const dataFormaturaSelected = checkElement('#' + fieldsConfig.dataFormaturaId);
    const interesseSelected = checkElement('#' + fieldsConfig.interesseId);
    //const unidadeSelected = checkElement('#' + fieldsConfig.unidadeId);
    //const filialSelected = checkElement('#' + fieldsConfig.filialId);
    //const unidade = 'Medcel';
    //const filial = 'Medcel';

    if (!emailSelected && !telSelected && !telDDISelected) {
        console.log('Identificadores não encontrados');
        return false;
    }

    //20221216 - New fields User 
    const dtnascSelected = checkElement('#' + fieldsConfig.dtnascId);
    const generoSelected = checkElement('#' + fieldsConfig.generoId);
    const cpfSelected = checkElement('#' + fieldsConfig.cpfId);
    const cpfIndicanteSelected = checkElement('#' + fieldsConfig.cpfIndicanteId);
    const faculdadeformacaoSelected = checkElement('#' + fieldsConfig.faculdadeformacaoId);
    const listaesperafaculSelected = checkElement('#' + fieldsConfig.listaesperafaculId);
    const siglaufSelected = checkElement('#' + fieldsConfig.siglaufId);
    const jornadainboundSelected = checkElement('#' + fieldsConfig.jornadainboundId);
    const origemSelected = checkElement('#' + fieldsConfig.origemId);
    const subOrigemSelected = checkElement('#' + fieldsConfig.subOrigemId);
    const outrasOrigensSelected = checkElement('#' + fieldsConfig.outrasOrigensId);
    const observacoesSelected = checkElement('#' + fieldsConfig.observacoesId);
    //20230706 - Campos Medcel
    const dataProgOppSelected = checkElement('#' + fieldsConfig.dataProgOpp);
    const procPreValidSelected = checkElement('#' + fieldsConfig.procPreValid);
    //20221216 - Campos para o evento Insider
    const dataeventoSelected = checkElement('#' + fieldsConfig.dataeventoId);
    const nomeeventoSelected = checkElement('#' + fieldsConfig.nomeeventoId);
    const localeventoSelected = checkElement('#' + fieldsConfig.localeventoId);
    const escolhacursoSelected = checkElement('#' + fieldsConfig.escolhacursoId);
    const faculdadeinteresseSelected = checkElement('#' + fieldsConfig.faculdadeinteresseId);
    const pretendefazerprovaSelected = checkElement('#' + fieldsConfig.pretendefazerprovaId);
    const anoprovaSelected = checkElement('#' + fieldsConfig.anoprovaId);

    let nomeLP = '';
    const hasIpemed = document.location.hostname.indexOf('medcel');
    if (hasIpemed > -1) {
        nomeLP = document.location.hostname + document.location.pathname;
    } else {
        nomeLP = '' + document.referrer;
        nomeLP = String(nomeLP).substring(0, 253); // Impedir que campo nomeLP seja maior que 254 bytes.
    }

    if (nomeSelected) {
        let eName = nomeSelected;
        let eNameRegex = `^[A-zÀ-ÿ][A-zÀ-ÿ']+\\s([A-zÀ-ÿ']\\s?)*[A-zÀ-ÿ][A-zÀ-ÿ']+$`;
        eName.setAttribute('pattern', eNameRegex);
        eName.setAttribute('title', "Por favor, preencha o nome e sobrenome!");
        inputNameTrim(nomeSelected);
    }

    if (telSelected) {
        var ePhone = telSelected;
        var ePhoneRegex = `^\\([1-9]{2}\\) ?[9]{1}[2-9]{1}[0-9]{3}-[0-9]{4}$`;
        ePhone.setAttribute('pattern', ePhoneRegex);
        ePhone.setAttribute('title', "O número deve ser válido e no formato (99) 99999-9999");
        inputCelMask(telSelected);
    };

    if (profissaoSelected) {
        profissaoSelected.options.length = 0;
        profissaoList.forEach((element, i) => {
            let option = document.createElement('option');
            option.value = element.value;
            option.text = element.text;
            if (i == 0) {
                option.disabled = true;
                option.selected = true;
            }
            profissaoSelected.add(option);
        });
    }

    function checkElementValue(elementField) {
        return (!elementField.value) ? '' : elementField.value;
    }

    function checkElement(elementId) {
        return (!document.querySelector(elementId)) ? '' : (document.querySelector(elementId));
    }

    // ============================================================
    // INÍCIO DAS FUNÇÕES DE INTEGRAÇÃO COM SEGMENT
    // ============================================================

    /**
     * Formata os campos do payload para o padrão esperado pelo Segment
     * Retorna objeto contendo APENAS as chaves da Segment (sem as chaves originais do Salesforce)
     */
    function formatFieldsForSegment(basePayload) {
        const formatted = {};

        // Mapeamento de dados pessoais
        if (basePayload.FirstName) {
            formatted.name = basePayload.FirstName + ' ' + (basePayload.LastName || ':-)');
            formatted.first_name = basePayload.FirstName;
            formatted.last_name = basePayload.LastName || basePayload.FirstName;
        }

        if (basePayload.MobilePhone) {
            formatted.phone = basePayload.MobilePhone;
        }

        if (basePayload.Email) {
            formatted.email = basePayload.Email;
        }

        // Mapeamento de dados demográficos
        if (basePayload.Data_de_Nascimento__c) {
            formatted.birth_date = basePayload.Data_de_Nascimento__c;
        }

        if (basePayload.Genero__c) {
            formatted.gender = basePayload.Genero__c;
        }

        if (basePayload.CPF__c) {
            formatted.cpf = basePayload.CPF__c;
        }

        if (basePayload.siglaUf) {
            formatted.state = basePayload.siglaUf;
        }

        // Mapeamento de dados profissionais/acadêmicos
        if (basePayload.Profissao__c) {
            formatted.occupation = basePayload.Profissao__c;
        }

        if (basePayload.DATA_FORMATURA__c) {
            formatted.graduation_year = basePayload.DATA_FORMATURA__c;
        }

        if (basePayload.FACULDADE_DE_FORMATURA__c) {
            formatted.graduation_college = basePayload.FACULDADE_DE_FORMATURA__c;
        }

        if (basePayload.Faculdade_lista_espera__c) {
            formatted.waiting_list_college = basePayload.Faculdade_lista_espera__c;
        }

        if (basePayload.NUMERO_CRM__c) {
            formatted.crm_number = basePayload.NUMERO_CRM__c;
        }

        // Mapeamento de interesse/curso (específico Medcel)
        if (basePayload.INTERESSE_CURSO_PREPARATORIO__c) {
            formatted.interest = basePayload.INTERESSE_CURSO_PREPARATORIO__c;
        }

        // Mapeamento de unidade/filial
        if (basePayload.Unidade__c) {
            formatted.unit = basePayload.Unidade__c;
        }

        if (basePayload.Filial__c) {
            formatted.branch = basePayload.Filial__c;
        }

        // Mapeamento de indicação
        if (basePayload.CPFIndicante__c) {
            formatted.referrer_cpf = basePayload.CPFIndicante__c;
        }

        // Mapeamento de jornada
        if (basePayload.jornadaInbound) {
            formatted.inbound_journey = basePayload.jornadaInbound;
        }

        // Mapeamento de origens/UTMs
        if (basePayload.ORIGEM_LEAD__c) {
            formatted.lead_source = basePayload.ORIGEM_LEAD__c;
        }

        if (basePayload.SUBORIGEM_TRADE__c) {
            formatted.salesforce_subsource = basePayload.SUBORIGEM_TRADE__c;
        }

        if (basePayload.OUTRAS_ORIGENS_LEAD__c) {
            formatted.salesforce_other_lead_sources = basePayload.OUTRAS_ORIGENS_LEAD__c;
        }

        if (basePayload.OBSERVACOES_OPORTUNIDADE__c) {
            formatted.notes = basePayload.OBSERVACOES_OPORTUNIDADE__c;
        }

        // Mapeamento de UTMs
        if (basePayload.ORIGEM_UTM__c) formatted.utm_source = basePayload.ORIGEM_UTM__c;
        if (basePayload.MIDIA_UTM__c) formatted.utm_medium = basePayload.MIDIA_UTM__c;
        if (basePayload.CAMPANHA_UTM__c) formatted.utm_campaign = basePayload.CAMPANHA_UTM__c;
        if (basePayload.Grupo_UTM__c) formatted.utm_content = basePayload.Grupo_UTM__c;
        if (basePayload.Termo_UTM__c) formatted.utm_term = basePayload.Termo_UTM__c;
        if (basePayload.GCLID__c) formatted.gclid = basePayload.GCLID__c;

        // Campos específicos Medcel
        if (basePayload.DataProgramadaCriacaoOportunidade__c) {
            formatted.scheduled_opportunity_creation_date = basePayload.DataProgramadaCriacaoOportunidade__c;
        }

        if (basePayload.ProcessamentodePreValidacao__c) {
            formatted.pre_validation_processing = basePayload.ProcessamentodePreValidacao__c;
        }

        // DDI específico do Medcel
        if (basePayload.dialCode) {
            formatted.country_dial_code = basePayload.dialCode;
        }

        // Campos de evento
        if (basePayload.dataEvento) {
            formatted.event_date = basePayload.dataEvento;
        }
        if (basePayload.nomeEvento) {
            formatted.event_name = basePayload.nomeEvento;
        }
        if (basePayload.localEvento) {
            formatted.event_location = basePayload.localEvento;
        }
        if (basePayload.escolhaCurso) {
            formatted.course_choice = basePayload.escolhaCurso;
        }
        if (basePayload.faculdaDeInteresse) {
            formatted.college_interest = basePayload.faculdaDeInteresse;
        }
        if (basePayload.pretendeFazerProva) {
            formatted.intends_exam = basePayload.pretendeFazerProva;
        }
        if (basePayload.anoProva) {
            formatted.exam_year = basePayload.anoProva;
        }

        return formatted;
    }

    /**
     * Envia os dados para o Segment via analytics.js
     * Retorna uma Promise que resolve em até 3 segundos ou quando completar
     */
    function sendToSegment(payload) {
        return new Promise((resolve) => {
            // Verifica se o analytics está disponível
            if (typeof analytics === 'undefined' || !analytics.identify || !analytics.track) {
                console.warn('[Segment] Analytics.js não disponível');
                resolve();
                return;
            }

            const formatted = formatFieldsForSegment(payload);

            const identifyTraits = {
                name: formatted.name || '',
                email: formatted.email || '',
                phone: formatted.phone || '',
                occupation: formatted.occupation || ''
            };

            const trackProperties = {
                ...formatted,
                // Campos padrão do contrato Segment
                salesforce_business_unit: originConfig.vertical || 'Preparatório',
                lead_source: originConfig.origem || 'Marketing Digital',
                salesforce_subsource: originConfig.subOrigem || 'Ação Pontual',
                salesforce_other_lead_sources: originConfig.outrasOrigens || '',
                salesforce_direct_contact_category: originConfig.classificacaoInteracao || '',
                salesforce_interaction_description: originConfig.descricaoInteracao || nomeLP,
                interaction_score: originConfig.scoreInteracao || '',
                salesforce_record_type_id: originConfig.recordTypeId || '012Ia0000004HadIAE',
                landing_page_url: nomeLP || window.location.origin + window.location.pathname,
                application_name: 'edmed',
                application_feature: 'landing_page',
                environment: originConfig.environmentSf || 'PRD'
            };

            console.log("[Segment] identifyTraits:", JSON.stringify(identifyTraits, null, 2));
            console.log("[Segment] trackProperties:", JSON.stringify(trackProperties, null, 2));

            // Reset do usuário anterior
            analytics.reset();

            const timeoutMs = 3000;
            let identifyCompleted = false;
            let trackCompleted = false;

            // Timeout de segurança para não bloquear o fluxo
            const timeout = setTimeout(() => {
                console.warn("[Segment] Timeout - prosseguindo sem confirmação");
                resolve();
            }, timeoutMs);

            function checkCompletion() {
                if (identifyCompleted && trackCompleted) {
                    clearTimeout(timeout);
                    resolve();
                }
            }
            
            // Chamar identify
            analytics.identify(identifyTraits, {}, () => {
                identifyCompleted = true;
                checkCompletion();
            });

            // Chamar track
            analytics.track("form_submitted", trackProperties, {}, () => {
                trackCompleted = true;
                checkCompletion();
            });
            
        });
    }

    // ============================================================
    // FIM DAS FUNÇÕES DE INTEGRAÇÃO COM SEGMENT
    // ============================================================

    const formListener = function (callback) {
        return new Promise((resolve, reject) => {
            let wasSent = false;
            function reqServerSide(event) {
                if (typeof callback === 'function') callback();
                //event.preventDefault();
                if (wasSent) {
                    wasSent = true;
                    console.log('*** Duplicate Lead ***');
                    return;
                }

                const nome = checkElementValue(nomeSelected);
                let primeiroNome = nome.split(' ').slice(0, 1).join(' ');
                let sobrenome = nome.split(' ').slice(1).join(' ');
                sobrenome = (!sobrenome) ? ':-)' : sobrenome;

                let dialCode = '';
                try {
                    if (iti) {
                        dialCode = iti.getSelectedCountryData().dialCode;
                    }
                } catch (e) {
                    dialCode = '55';
                }

                let celular = checkElementValue(telSelected);
                if (celular) {
                    celular = celular.replace(/[^0-9]+/g, '');
                    celular = (celular.toString().length <= 11 && dialCode == '55') ? '+55' + celular : '+' + celular;
                } else {
                    celular = checkElementValue(telDDISelected);
                }

                let dataFormatura = checkElementValue(dataFormaturaSelected);
                if (dataFormatura) {
                    dataFormatura = dataFormatura + "-01-01T00:00:00Z";
                }

                const url = new URL(document.location.href);
                const searchParams = new URLSearchParams(url.search);

                originConfig.origem = (!origemSelected) ? originConfig.origem : checkElementValue(origemSelected);
                originConfig.subOrigem = (!subOrigemSelected) ? originConfig.subOrigem : checkElementValue(subOrigemSelected);
                originConfig.outrasOrigens = (!outrasOrigensSelected) ? originConfig.outrasOrigens : checkElementValue(outrasOrigensSelected);
                originConfig.observacoes = (!observacoesSelected) ? originConfig.observacoes : checkElementValue(observacoesSelected);
                originConfig.faculdadeFormacaoId = (!faculdadeformacaoSelected) ? originConfig.faculdadeFormacaoId : checkElementValue(faculdadeformacaoSelected);

                var gclid = '';
                var utmCampanha = '';
                var utmMidia = '';
                var utmOrigem = '';
                var utmGrupo = '';
                var utmTermo = '';

                if (searchParams.get('utm_source') || searchParams.get('utm_medium')) {
                    gclid = (!searchParams.get('gclid')) ? '' : searchParams.get('gclid');
                    utmCampanha = (!searchParams.get('utm_campaign')) ? '' : searchParams.get('utm_campaign');
                    utmMidia = (!searchParams.get('utm_medium')) ? '' : searchParams.get('utm_medium');
                    utmOrigem = (!searchParams.get('utm_source')) ? '' : searchParams.get('utm_source');
                    utmGrupo = (!searchParams.get('utm_content')) ? '' : searchParams.get('utm_content');
                    utmTermo = (!searchParams.get('utm_term')) ? '' : searchParams.get('utm_term');
                } else {
                    gclid = (!getCookie('gclid')) ? '' : getCookie('gclid');
                    utmCampanha = (!getCookie('utm_campaign')) ? '' : getCookie('utm_campaign');
                    utmMidia = (!getCookie('utm_medium')) ? '' : getCookie('utm_medium');
                    utmOrigem = (!getCookie('utm_source')) ? '' : getCookie('utm_source');
                    utmGrupo = (!getCookie('utm_content')) ? '' : getCookie('utm_content');
                    utmTermo = (!getCookie('utm_term')) ? '' : getCookie('utm_term');
                }

                let interesse = checkElementValue(interesseSelected);

                // Dados Marketing
                const payLoad = {
                    "VERTICAL__c": originConfig.vertical,
                    "ORIGEM_LEAD__c": originConfig.origem,
                    "SUBORIGEM_TRADE__c": originConfig.subOrigem,
                    "NOME_LP__c": nomeLP,
                    "Unidade__c": originConfig.unidade,
                    "Filial__c": originConfig.filial,
                };

                if (originConfig.outrasOrigens) { payLoad.OUTRAS_ORIGENS_LEAD__c = originConfig.outrasOrigens };
                if (originConfig.observacoes) { payLoad.OBSERVACOES_OPORTUNIDADE__c = originConfig.observacoes };
                if (interesse) { payLoad.INTERESSE_CURSO_PREPARATORIO__c = interesse };
                if (utmCampanha) { payLoad.CAMPANHA_UTM__c = utmCampanha };
                if (utmMidia) { payLoad.MIDIA_UTM__c = utmMidia };
                if (utmOrigem) { payLoad.ORIGEM_UTM__c = utmOrigem };
                if (gclid) { payLoad.GCLID__c = gclid };
                if (utmGrupo) { payLoad.Grupo_UTM__c = utmGrupo };
                if (utmTermo) { payLoad.Termo_UTM__c = utmTermo };

                // Dados Cadastrais
                payLoad.FirstName = primeiroNome;
                payLoad.LastName = sobrenome;
                if (celular) {
                    payLoad.MobilePhone = celular
                    payLoad.country_data = {};
                    payLoad.dialCode = dialCode;
                };
                if (emailSelected) { payLoad.Email = checkElementValue(emailSelected) };
                if (dtnascSelected) {
                    if (checkElementValue(dtnascSelected)) {
                        payLoad.Data_de_Nascimento__c =
                            checkElementValue(dtnascSelected).split('/').reverse().join('-') + "T00:00:00Z"
                    }
                };
                if (generoSelected) { payLoad.Genero__c = checkElementValue(generoSelected) };
                if (cpfSelected) { payLoad.CPF__c = checkElementValue(cpfSelected) };
                if (cpfIndicanteSelected) {
                    payLoad.CPFIndicante__c = checkElementValue(cpfIndicanteSelected);
                };
                if (siglaufSelected) { payLoad.siglaUf = checkElementValue(siglaufSelected) };
                payLoad.OPTIN_EMAIL__c = true;
                payLoad.OPTIN_SMS__c = true;
                payLoad.OPTIN_WHATSAPP__c = true;


                // Dados Carreira e Formação
                if (profissaoSelected) { payLoad.Profissao__c = checkElementValue(profissaoSelected) };
                //if (faculdadeformacaoSelected) { payLoad.Faculdade_de_Formatura__c = checkElementValue(faculdadeformacaoSelected) };
                if (originConfig.faculdadeFormacaoId) { payLoad.FACULDADE_DE_FORMATURA__c = originConfig.faculdadeFormacaoId };
                if (dataFormatura) { payLoad.DATA_FORMATURA__c = dataFormatura };
                if (listaesperafaculSelected) { payLoad.Faculdade_lista_espera__c = checkElementValue(listaesperafaculSelected) };
                if (jornadainboundSelected) { payLoad.jornadaInbound = checkElementValue(jornadainboundSelected) };

                // Dados Interação de Marketing
                payLoad.score = {};
                payLoad.score.Classificacao_da_Interacao__c = originConfig.classificacaoInteracao;
                payLoad.score.Descricao_da_Interacao__c = originConfig.descricaoInteracao;
                payLoad.score.Pontuacao__c = originConfig.scoreInteracao;
                if (originConfig.scoreInteracao) { payLoad.Pontuacao__c = originConfig.scoreInteracao };
                payLoad.Categoria_Contato_Direto__c = originConfig.classificacaoInteracao;
                payLoad.Descricao_da_Interacao__c = originConfig.descricaoInteracao;


                // Eventos Insider
                payLoad.nomeCampanhaEvento = document.location.pathname.replaceAll('/', '');
                if (dataeventoSelected) { payLoad.dataEvento = checkElementValue(dataeventoSelected) };
                if (nomeeventoSelected) { payLoad.nomeEvento = checkElementValue(nomeeventoSelected) };
                if (localeventoSelected) { payLoad.localEvento = checkElementValue(localeventoSelected) };
                if (escolhacursoSelected) { payLoad.escolhaCurso = checkElementValue(escolhacursoSelected) };
                if (faculdadeinteresseSelected) { payLoad.faculdaDeInteresse = checkElementValue(faculdadeinteresseSelected) };
                if (pretendefazerprovaSelected) { payLoad.pretendeFazerProva = checkElementValue(pretendefazerprovaSelected) };
                if (anoprovaSelected) { payLoad.anoProva = checkElementValue(anoprovaSelected) };

                // Params
                const eventNameGTM = originConfig.serverEvent;
                const timestamp = new Date();
                if (originConfig.recordTypeId) { payLoad.RecordTypeId = originConfig.recordTypeId };
                payLoad.event_name = eventNameGTM;
                payLoad.insider_event_name = originConfig.eventoInsider;
                payLoad.environmentSf = originConfig.environmentSf;
                payLoad.timestampISO = timestamp.toISOString();
                //20230706 - Novos Campos Medcel
                if (dataProgOppSelected) { payLoad.DataProgramadaCriacaoOportunidade__c = checkElementValue(dataProgOppSelected) };
                if (procPreValidSelected) { payLoad.ProcessamentodePreValidacao__c = checkElementValue(procPreValidSelected) };

                const raw = JSON.stringify(payLoad);
                const myHeaders = new Headers();
                myHeaders.append("Content-Type", "application/json");
                if (originConfig.gtmServerPreview) {
                    myHeaders.append("X-Gtm-Server-Preview", originConfig.gtmServerPreview);
                }

                const requestOptions = {
                    method: 'POST',
                    headers: myHeaders,
                    body: raw,
                    redirect: 'follow'
                };

                //Requisição para o contêiner GTM-Server-Side e Segment em paralelo
                wasSent = true;

                console.log("[Lead CRM] Submit CRM - MEDCEL Data");
                console.log("[Lead CRM] URL:", urlMedcel);
                console.log("[Lead CRM] Payload:", JSON.stringify(payLoad, null, 2));

                // Promise do endpoint Medcel (Afya)
                const medcelPromise = fetch(urlMedcel, requestOptions);

                // Promise do Segment (não bloqueante)
                const segmentPromise = sendToSegment(payLoad);

                // Aguarda ambas as requisições (usando allSettled para não falhar se um der erro)
                Promise.allSettled([medcelPromise, segmentPromise]).then((results) => {
                    const medcelResult = results[0];

                    if (medcelResult.status === 'rejected') {
                        console.error('[Medcel] Erro ao enviar:', medcelResult.reason);
                        reject(medcelResult.reason);
                    } else {
                        resolve();
                    }
                });

            }
            formSelected.addEventListener('submit', reqServerSide);
        });
    }

    const setOrigin = function (key, value) {
        if (key in originConfig) {
            originConfig[key] = value;
            return true;
        } else {
            return 'A chave utilizada não existe'
        }
    }

    const getOrigin = function () {
        return originConfig;
    }

    function inputNameTrim(inputName) {
        inputName.addEventListener('blur', function (e) {
            const name = e.target.value.trim();
            e.target.value = name;
        });
    }

    function inputCelMask(inputPhone) {
        inputPhone.addEventListener('blur', function (e) {
            const phone = e.target.value.replace(/\D/g, '');
            if (phone.length > 0) {
                if (phone.length === 10) {
                    const value = phone.match(/(\d{2})(\d{4})(\d{4})/);
                    e.target.value = `(${value[1]}) ${value[2]}-${value[3]}`;
                } else {
                    const value = phone.match(/(\d{2})(\d{5})(\d{4})/);
                    e.target.value = `(${value[1]}) ${value[2]}-${value[3]}`;
                }
            } else {
                e.target.value = '';
            }
        });
    }

    function checkForm() {
        return {
            'Form_Id': String(formSelected.id),
            'Fields': {
                'Nome': String((!nomeSelected) ? false : true),
                'Celular': String((!telSelected) ? false : true),
                'Email': String((!emailSelected) ? false : true),
                'Profissao': String((!profissaoSelected) ? false : true),
                'Data_Formatura': String((!dataFormaturaSelected) ? false : true),
                'Interesse': String((!interesseSelected) ? false : true)
            }
        }
    }

    function getCookie(cname) {
        let name = cname + "=";
        let decodedCookie = decodeURIComponent(document.cookie);
        let ca = decodedCookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) == ' ') {
                c = c.substring(1);
            }
            if (c.indexOf(name) == 0) {
                return c.substring(name.length, c.length);
            }
        }
        return "";
    }

    return { setOrigin, getOrigin, formListener, checkForm };
}