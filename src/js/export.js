// ========================================
// D&D 5e Dynamic Sheet - Export/Import Functions
// ========================================

function exportToPDF() {
    const btn = event.currentTarget;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generando...';
    btn.disabled = true;

    let chartImage = null;
    const originalCanvas = document.getElementById('statsRadarChart');
    if (originalCanvas) {
        chartImage = originalCanvas.toDataURL("image/png");
    }

    const originalElement = document.querySelector('.container.mx-auto.max-w-6xl');
    const element = originalElement.cloneNode(true);

    const tabsNav = element.querySelector('.flex.flex-wrap.border-b-2');
    if (tabsNav) tabsNav.remove();

    const clonedCanvas = element.querySelector('#statsRadarChart');
    if (clonedCanvas && chartImage) {
        const img = document.createElement('img');
        img.src = chartImage;
        img.style.width = '100%';
        img.style.maxWidth = '400px';
        img.style.margin = '0 auto';
        clonedCanvas.parentNode.replaceChild(img, clonedCanvas);
    }

    const sections = element.querySelectorAll('.tab-content');
    sections.forEach((section, index) => {
        section.classList.remove('hidden');
        section.style.display = 'block';
        section.style.marginBottom = '40px';
        section.style.opacity = '1';
        
        if (index < sections.length - 1) {
            const pageBreak = document.createElement('div');
            pageBreak.style.pageBreakAfter = 'always';
            section.appendChild(pageBreak);
        }
    });

    const charName = document.getElementById('charName').value || 'Personaje';
    const opt = {
        margin: [10, 5, 10, 5],
        filename: `Ficha_${charName}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
            scale: 2, 
            useCORS: true, 
            letterRendering: true,
            width: 800,
            scrollY: 0
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save().then(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        alert("¡PDF generado! Revisa tu carpeta de descargas.");
    }).catch(err => {
        console.error("Error crítico:", err);
        btn.innerHTML = originalText;
        btn.disabled = false;
        alert("Hubo un error al generar el PDF. Revisa la consola.");
    });
}

function downloadCharacter() {
    const dataToSave = {
        ...character,
        info: {
            name: document.getElementById('charName').value,
            class: document.getElementById('charClass').value,
            race: document.getElementById('charRace').value,
            level: document.getElementById('charLevel').value,
            background: document.getElementById('charBackground').value,
            alignment: document.getElementById('charAlignment').value,
            player: document.getElementById('playerName').value,
            xp: document.getElementById('charXP').value
        },
        combat: {
            ac: document.getElementById('combatAC').value,
            init: document.getElementById('combatInit').value,
            speed: document.getElementById('combatSpeed').value,
            hpMax: document.getElementById('hpMax').value,
            hpCurrent: document.getElementById('hpCurrent').value,
            hpTemp: document.getElementById('hpTemp').value,
            hitDice: document.getElementById('hitDiceTotal').value
        },
        money: {
            cp: document.getElementById('coinCP').value,
            sp: document.getElementById('coinSP').value,
            gp: document.getElementById('coinGP').value,
            pp: document.getElementById('coinPP').value
        },
        bio: {
            traits: document.getElementById('bioTraits').value,
            ideals: document.getElementById('bioIdeals').value,
            bonds: document.getElementById('bioBonds').value,
            flaws: document.getElementById('bioFlaws').value,
            backstory: document.getElementById('bioBackstory').value,
            notes: document.getElementById('bioNotes').value
        }
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dataToSave));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", (dataToSave.info.name || "Personaje") + ".json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
}

function loadCharacter(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            character.stats = data.stats || character.stats;
            character.proficiencies = data.proficiencies || [];
            character.spells = data.spells || [];
            character.inventory = data.inventory || [];
            
            if(data.info) {
                document.getElementById('charName').value = data.info.name;
                document.getElementById('charClass').value = data.info.class;
                document.getElementById('charRace').value = data.info.race;
                document.getElementById('charLevel').value = data.info.level;
                document.getElementById('charBackground').value = data.info.background;
                document.getElementById('charAlignment').value = data.info.alignment;
                document.getElementById('playerName').value = data.info.player;
                document.getElementById('charXP').value = data.info.xp;
            }

            if(data.combat) {
                document.getElementById('combatAC').value = data.combat.ac;
                document.getElementById('combatInit').value = data.combat.init;
                document.getElementById('combatSpeed').value = data.combat.speed;
                document.getElementById('hpMax').value = data.combat.hpMax;
                document.getElementById('hpCurrent').value = data.combat.hpCurrent;
                document.getElementById('hpTemp').value = data.combat.hpTemp;
                document.getElementById('hitDiceTotal').value = data.combat.hitDice;
            }

            if(data.money) {
                document.getElementById('coinCP').value = data.money.cp;
                document.getElementById('coinSP').value = data.money.sp;
                document.getElementById('coinGP').value = data.money.gp;
                document.getElementById('coinPP').value = data.money.pp;
            }

            if(data.bio) {
                document.getElementById('bioTraits').value = data.bio.traits;
                document.getElementById('bioIdeals').value = data.bio.ideals;
                document.getElementById('bioBonds').value = data.bio.bonds;
                document.getElementById('bioFlaws').value = data.bio.flaws;
                document.getElementById('bioBackstory').value = data.bio.backstory;
                document.getElementById('bioNotes').value = data.bio.notes;
            }

            renderAttributes();
            renderSkills();
            renderInventory();
            renderSpells();
            updateDerivedStats();
            updateHPStatus();
            
            alert("Ficha cargada con éxito!");

        } catch(err) {
            console.error(err);
            alert("Error al leer el archivo. Asegúrate de que sea un JSON válido.");
        }
    };
    reader.readAsText(file);
}
