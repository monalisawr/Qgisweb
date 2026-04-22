/**
 * GIS Dashboard Script
 * Focus: Winangun Zone B Only
 */

// Konfigurasi Data GeoJSON (Berdasarkan Koordinat Zone B yang Anda berikan)
const zoneData = {
    "type": "FeatureCollection",
    "features": [
        { 
            "type": "Feature", 
            "properties": { 
                "fid": 2, 
                "name": "Winangun Zone B", 
                "type": "Industrial Area",
                "status": "Operational",
                "area_code": "WNG-B"
            }, 
            "geometry": { 
                "type": "MultiPolygon", 
                "coordinates": [[[[124.833671678787823, 1.44420419183832], [124.833110556315404, 1.445710727264816], [124.832341016924559, 1.445710727264816], [124.832308952783308, 1.446399886754372], [124.832501337631001, 1.446688372059953], [124.831507349251211, 1.448130798037464], [124.831844022734657, 1.448531471757228], [124.831760124891559, 1.448963684268101], [124.831857292312804, 1.449384608418828], [124.831776319361795, 1.450007899805995], [124.832286448423176, 1.450979262664584], [124.833403873767168, 1.449514123526387], [124.833363387341649, 1.449068915313116], [124.833193344354527, 1.449068915313116], [124.833258122635343, 1.448429434271846], [124.834254088702821, 1.449036536530555], [124.834731828523786, 1.448947494876126], [124.834618466532376, 1.448324203197129], [124.835055719927851, 1.447741384848682], [124.836075977850641, 1.448801790343147], [124.837493002743372, 1.449489839444285], [124.838729392958143, 1.44972925991025], [124.842096357736537, 1.446989333701736], [124.84105414157834, 1.447338959115202], [124.84080233096293, 1.446660685763939], [124.841551616454879, 1.445576874166051], [124.840126826265745, 1.444602327770995], [124.839339442213841, 1.445361349518544], [124.839315916893895, 1.446919092593384], [124.837096289574603, 1.446480787447826], [124.837000801529257, 1.444084793955431], [124.833734160886266, 1.444218630145836], [124.833671678787823, 1.44420419183832]]]] 
            }
        }
    ]
};

// Inisialisasi Peta
const map = L.map('map', {
    center: [1.4468, 124.8365], // Fokus ke koordinat Zone B
    zoom: 15,
    zoomControl: false
});

// Tambahkan Basemap Dark Mode
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Fungsi Update Sidebar
function updateSidebar(props) {
    const panel = document.getElementById('feature-details');
    panel.innerHTML = `
        <h2 style="color: var(--primary); margin: 0 0 10px 0;">${props.name}</h2>
        <span style="display:inline-block; margin-bottom:15px; font-size: 0.75rem; background: rgba(16,185,129,0.2); color: var(--primary); padding: 4px 12px; border-radius: 20px; font-weight:600;">
            ${props.status}
        </span>
        <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 15px;">
            <p style="margin: 8px 0;"><strong>ID Wilayah:</strong> ${props.area_code}</p>
            <p style="margin: 8px 0;"><strong>Kategori:</strong> ${props.type}</p>
            <p style="margin: 8px 0; font-size: 0.85rem; opacity: 0.7;">Wilayah ini mencakup area industri strategis di Winangun dengan akses logistik utama.</p>
        </div>
        <button onclick="alert('Mengekspor laporan Winangun Zone B...')" style="width:100%; margin-top:25px; padding:12px; background:var(--primary); border:none; border-radius:8px; color:white; font-weight:600; cursor:pointer;">
            Download Report (PDF)
        </button>
    `;
}

// Render Layer GeoJSON
const geoJsonLayer = L.geoJSON(zoneData, {
    style: {
        fillColor: '#10b981',
        weight: 2,
        opacity: 1,
        color: 'white',
        dashArray: '3',
        fillOpacity: 0.4
    },
    onEachFeature: (feature, layer) => {
        layer.on({
            mouseover: (e) => {
                e.target.setStyle({ fillOpacity: 0.7, weight: 4 });
            },
            mouseout: (e) => {
                geoJsonLayer.resetStyle(e.target);
            },
            click: (e) => {
                map.fitBounds(e.target.getBounds());
                updateSidebar(feature.properties);
            }
        });
    }
}).addTo(map);

// Filter Pencarian
document.getElementById('mapSearch').addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase();
    geoJsonLayer.eachLayer(layer => {
        const name = layer.feature.properties.name.toLowerCase();
        if (name.includes(val)) {
            layer.setStyle({ fillOpacity: 0.8 });
            if(val.length > 2) map.fitBounds(layer.getBounds());
        } else {
            geoJsonLayer.resetStyle(layer);
        }
    });
});

// Hilangkan Loader saat halaman siap
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 500);
    }, 800);
});