import { Component, OnInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';

import WebScene from '@arcgis/core/WebScene';
import SceneView from '@arcgis/core/views/SceneView';
import esriConfig from "@arcgis/core/config";
import Map from "@arcgis/core/Map";
import SceneLayer from "@arcgis/core/layers/SceneLayer"; // Import SceneLayer
import { HEATMAP_ALERT_COUNT, HEATMAP_CONSUMPTION, HEATMAP_DATA_AVAILABILITY_SCORE, SITES } from './constant';
import FeatureLayer from '@arcgis/core/layers/FeatureLayer';
import Point from '@arcgis/core/geometry/Point';
import SimpleMarkerSymbol from '@arcgis/core/symbols/SimpleMarkerSymbol';
import SimpleRenderer from '@arcgis/core/renderers/SimpleRenderer';
import Graphic from '@arcgis/core/Graphic';
import UniqueValueRenderer from '@arcgis/core/renderers/UniqueValueRenderer';
import TextSymbol from '@arcgis/core/symbols/TextSymbol';
import LabelClass from '@arcgis/core/layers/support/LabelClass';
import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer';
import PictureMarkerSymbol from '@arcgis/core/symbols/PictureMarkerSymbol';
import Polyline from '@arcgis/core/geometry/Polyline';
import SimpleLineSymbol from '@arcgis/core/symbols/SimpleLineSymbol';
import PointSymbol3D from '@arcgis/core/symbols/PointSymbol3D';
import ObjectSymbol3DLayer from '@arcgis/core/symbols/ObjectSymbol3DLayer';
import LabelSymbol3D from '@arcgis/core/symbols/LabelSymbol3D';
import TextSymbol3DLayer from '@arcgis/core/symbols/TextSymbol3DLayer';
import IconSymbol3DLayer from '@arcgis/core/symbols/IconSymbol3DLayer';
import LineSymbol3D from '@arcgis/core/symbols/LineSymbol3D';
import PointSymbbol3DLayer from '@arcgis/core/symbols/PathSymbol3DLayer';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent implements OnInit, OnDestroy {
  @ViewChild('mapViewNode', { static: true }) private mapViewEl!: ElementRef;
  view: SceneView | undefined;
  map;

  constructor(
  ) {}

  ngOnInit(): void {

  }

  ngAfterViewInit() {
    esriConfig.apiKey = "AAPK42c8946bf93b4d33b26315762163300af2a7iancfHwc19TRSo35thrPVaa1vCkSW4W718K72WpLRqT5BbYFE2Wvz5E2zHFJ";
    // Initialize the 3D Scene
    this.map = new Map({
      basemap: "gray-vector",
      ground: "world-elevation",
    });
    const buildingLayer = new SceneLayer({
      portalItem: {
        id: "b8fec5af7dfe4866b1b8ac2d2800f282", // Standard Esri 3D Buildings
      },
      id: "3d-buildings-layer",
      title: "3D Buildings",
      opacity: 0.5, // 50% transparent
      popupEnabled: false, // disabled builidng info popupTooltip

    });
    this.map.add(buildingLayer);

    this.view = new SceneView({
      container: this.mapViewEl.nativeElement,
      map: this.map,
      center: [46.680193, 24.782571],

      zoom: 10,
      camera: {
        position: {
          x: 46.680193,
          y: 24.782571,
          z: 20000,
        },
        tilt: 60,
        heading: 0,
      },
    });
    this.addSitesCluster();
  }

  addSitesCluster() {
    const sitesFeatureLayers = SITES.map((siteInfo:any) => {
      const point = new Point({
        longitude: siteInfo.location.longitude,
        latitude: siteInfo.location.latitude,
      });

      const graphic = new Graphic({
        geometry: point,
        attributes: this.createAttributesForSites(siteInfo)
      });

      const siteRenderer = this.getSiteRenderer3D(siteInfo);
      const siteLabelingInfo = this.getLabelingInfoForSite3D(siteInfo);


      const siteFeatureLayer = new FeatureLayer({
        source: [graphic],
        fields: this.createFieldsForSites(),
        objectIdField: 'oid',
        id: siteInfo.site,
        geometryType: "point",
        spatialReference: { wkid: 4326 },
        title: 'cluster',
        renderer: siteRenderer,
        minScale: 0, // 0 means "Always visible when zoomed out" (World view)
        maxScale: 15000, // on zoom scale less than 15000, it'll hide
        labelingInfo:siteLabelingInfo,
      });
      return siteFeatureLayer;
    })

    this.map.addMany(sitesFeatureLayers);
  }

  
  createFieldsForSites():any {
    return [
      { name: "oid",alias: "Object ID",type: "oid"},
      { name: 'site', alias: 'Site Name', type: 'string' },
      { name: 'deviceCount ', alias: 'Device Count', type: 'integer'},
      { name: 'longitude', alias: 'Longitude', type: 'string' },
      { name: 'latitude', alias: 'Latitude', type: 'string' },
      { name: 'alerts', alias: 'Alerts', type: 'integer'},
      { name: 'consumption', alias: 'Consumption', type: 'double'},
      { name: 'dataAvailabilityScore', alias: 'Data Availability score', type: 'double'},
      { name: 'radius', alias: 'Radius', type: 'integer'},
      { name: 'labelPosition', alias: 'Label Position', type: 'string'},
    ]
  }
  
  createAttributesForSites(data) {
    return {
      oid: data.site,
      site: data.site,
      deviceCount: data.combinedCount.total,
      longitude: data.location.longitude,
      latitude: data.location.latitude,
      [HEATMAP_ALERT_COUNT]: data?.alertCount?.active || 0,
      [HEATMAP_CONSUMPTION]: data?.totalConsumption || 0,
      [HEATMAP_DATA_AVAILABILITY_SCORE]: data?.dataAvailabilityScore || 0,
      radius: parseInt(data.radius.toFixed(2)),
      labelPosition: data?.labelPosition,
    };
  }

getSiteRenderer3D(site: any) {

  const baseRadius = site?.radius || 10;

  // ✅ Make cluster bigger (controlled scaling)
  const radiusMultiplier = 12;   // 🔥 increased from 5 → 12
  const cylinderDiameter = baseRadius * 2 * radiusMultiplier;

  // ✅ Bigger height (but capped)
  const cylinderHeight = Math.min(cylinderDiameter / 2.5, 80); // 🔥 taller cluster

  return new SimpleRenderer({
    symbol: new PointSymbol3D({
      symbolLayers: [
        new ObjectSymbol3DLayer({
          resource: { primitive: "cylinder" },
          width: cylinderDiameter,
          height: cylinderHeight,
          material: {
            color: "rgba(0, 150, 255, 0.85)" // 🔥 better visible color
          }
        })
      ],

      // ✅ Place cylinder correctly on ground
      verticalOffset: {
        screenLength: 0,
        maxWorldLength: cylinderHeight / 2,
        minWorldLength: cylinderHeight / 2
      }
    })
  });
}



getLabelingInfoForSite3D(siteInfo) {
  return [
    new LabelClass({
      labelExpressionInfo: {
        expression: `$feature.site+"(${siteInfo.combinedCount.total})"`
      },
      symbol: new LabelSymbol3D({
        symbolLayers: [
          new TextSymbol3DLayer({
            material: { color: "black" },
            size: 14,
            halo: { color: "white", size: 1.5 },
            font: {
              family: "sans-serif",
              weight: "bold"
            }
          })
        ],
        verticalOffset: {
          screenLength: 6,
          maxWorldLength: 30,
          minWorldLength: 30
        }
      }),
      labelPlacement: "above-center",
      deconflictionStrategy: "none",
      minScale: 0,
      maxScale: 0
    })
  ];
}


  ngOnDestroy() {
    if (this.view) {
      this.view.destroy();
    }
  }
}
