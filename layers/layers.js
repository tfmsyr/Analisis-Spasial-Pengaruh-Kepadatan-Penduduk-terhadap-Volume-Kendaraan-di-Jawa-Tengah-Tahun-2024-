var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'Stamen Toner',
    'type': 'base',
        source: new ol.source.Stamen({
        layer: 'toner'
        })
})
]
});

        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSMStandard_0',
            'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: [new ol.Attribution({html: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>'})],
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });var format_LapakGIS_Batas_Kabupaten_2024_1 = new ol.format.GeoJSON();
var features_LapakGIS_Batas_Kabupaten_2024_1 = format_LapakGIS_Batas_Kabupaten_2024_1.readFeatures(json_LapakGIS_Batas_Kabupaten_2024_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGIS_Batas_Kabupaten_2024_1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_LapakGIS_Batas_Kabupaten_2024_1.addFeatures(features_LapakGIS_Batas_Kabupaten_2024_1);var lyr_LapakGIS_Batas_Kabupaten_2024_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_LapakGIS_Batas_Kabupaten_2024_1, 
                style: style_LapakGIS_Batas_Kabupaten_2024_1,
    title: 'LapakGIS_Batas_Kabupaten_2024<br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2024_1_0.png" />  870552 - 1242071 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2024_1_1.png" />  499033 - 870552 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2024_1_2.png" />  1613590 - 1985109 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2024_1_3.png" />  127514 - 499033 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2024_1_4.png" />  1242071 - 1613590 <br />'
        });

lyr_OSMStandard_0.setVisible(true);lyr_LapakGIS_Batas_Kabupaten_2024_1.setVisible(true);
var layersList = [baseLayer,lyr_OSMStandard_0,lyr_LapakGIS_Batas_Kabupaten_2024_1];
lyr_LapakGIS_Batas_Kabupaten_2024_1.set('fieldAliases', {'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'METADATA': 'METADATA', 'UPDATED': 'UPDATED', 'orig_ogc_fid': 'orig_ogc_fid', 'Jumlah Kendaraan_Mobil Penumpang': 'Jumlah Kendaraan_Mobil Penumpang', 'Jumlah Kendaraan_Bus': 'Jumlah Kendaraan_Bus', 'Jumlah Kendaraan_Truk': 'Jumlah Kendaraan_Truk', 'Jumlah Kendaraan_Sepeda Motor': 'Jumlah Kendaraan_Sepeda Motor', 'Jumlah Kendaraan_Jumlah': 'Jumlah Kendaraan_Jumlah', 'jumlah penduduk 2024_Jumlah Penduduk': 'jumlah penduduk 2024_Jumlah Penduduk', 'jumlah penduduk 2024_Kepadatan Penduduk per km persegi': 'jumlah penduduk 2024_Kepadatan Penduduk per km persegi', });
lyr_LapakGIS_Batas_Kabupaten_2024_1.set('fieldImages', {'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'METADATA': 'TextEdit', 'UPDATED': 'TextEdit', 'orig_ogc_fid': 'TextEdit', 'Jumlah Kendaraan_Mobil Penumpang': 'TextEdit', 'Jumlah Kendaraan_Bus': 'TextEdit', 'Jumlah Kendaraan_Truk': 'TextEdit', 'Jumlah Kendaraan_Sepeda Motor': 'TextEdit', 'Jumlah Kendaraan_Jumlah': 'TextEdit', 'jumlah penduduk 2024_Jumlah Penduduk': 'TextEdit', 'jumlah penduduk 2024_Kepadatan Penduduk per km persegi': 'TextEdit', });
lyr_LapakGIS_Batas_Kabupaten_2024_1.set('fieldLabels', {'KDPKAB': 'no label', 'KDPPUM': 'no label', 'WADMKK': 'inline label', 'WADMPR': 'inline label', 'METADATA': 'inline label', 'UPDATED': 'inline label', 'orig_ogc_fid': 'inline label', 'Jumlah Kendaraan_Mobil Penumpang': 'inline label', 'Jumlah Kendaraan_Bus': 'inline label', 'Jumlah Kendaraan_Truk': 'inline label', 'Jumlah Kendaraan_Sepeda Motor': 'inline label', 'Jumlah Kendaraan_Jumlah': 'inline label', 'jumlah penduduk 2024_Jumlah Penduduk': 'inline label', 'jumlah penduduk 2024_Kepadatan Penduduk per km persegi': 'inline label', });
lyr_LapakGIS_Batas_Kabupaten_2024_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});