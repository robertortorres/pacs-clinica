// OHIF v3 - app-config.js
// Aponta para Orthanc via DICOMweb
// Coloque em: ./config/ohif/app-config.js

window.config = {
  routerBasename: '/',
  showStudyList: true,

  dataSources: [
    {
      namespace: '@ohif/extension-default.dataSourcesModule.dicomweb',
      sourceName: 'dicomweb',
      configuration: {
        friendlyName: 'Orthanc PACS',
        name: 'orthanc',
        // Em produção, troque pelo IP/domínio real do servidor
        wadoUriRoot: 'http://SEU-IP:8042/wado',
        qidoRoot: 'http://SEU-IP:8042/dicom-web',
        wadoRoot: 'http://SEU-IP:8042/dicom-web',
        qidoSupportsIncludeField: false,
        imageRendering: 'wadors',
        thumbnailRendering: 'wadors',
        enableStudyLazyLoad: true,
        supportsFuzzyMatching: false,
        supportsWildcard: false,
        staticWado: false,
        // Autenticação básica do Orthanc
        requestOptions: {
          requestFromBrowser: true,
        },
      },
    },
  ],

  defaultDataSourceName: 'dicomweb',

  // Habilitar Cornerstone3D para MPR e 3D
  hotkeys: [
    { commandName: 'incrementActiveViewport', label: 'Next Viewport', keys: ['right'] },
    { commandName: 'decrementActiveViewport', label: 'Prev Viewport', keys: ['left'] },
    { commandName: 'rotateViewportCW', label: 'Rotate Right', keys: ['r'] },
    { commandName: 'rotateViewportCCW', label: 'Rotate Left', keys: ['l'] },
    { commandName: 'invertViewport', label: 'Invert', keys: ['i'] },
    { commandName: 'flipViewportHorizontal', label: 'Flip Horizontally', keys: ['h'] },
    { commandName: 'flipViewportVertical', label: 'Flip Vertically', keys: ['v'] },
    { commandName: 'scaleUpViewport', label: 'Zoom In', keys: ['+'] },
    { commandName: 'scaleDownViewport', label: 'Zoom Out', keys: ['-'] },
    { commandName: 'fitViewportToWindow', label: 'Fit to Window', keys: ['='] },
    { commandName: 'resetViewport', label: 'Reset', keys: ['space'] },
    { commandName: 'nextImage', label: 'Next Image', keys: ['down'] },
    { commandName: 'previousImage', label: 'Previous Image', keys: ['up'] },
    { commandName: 'previousViewportDisplaySet', label: 'Prev Series', keys: ['pagedown'] },
    { commandName: 'nextViewportDisplaySet', label: 'Next Series', keys: ['pageup'] },
    { commandName: 'setZoomTool', label: 'Zoom', keys: ['z'] },
    { commandName: 'setWwwcTool', label: 'W/L', keys: ['w'] },
    { commandName: 'setPanTool', label: 'Pan', keys: ['p'] },
    { commandName: 'setLengthTool', label: 'Length', keys: ['l'] },
    { commandName: 'setAngleTool', label: 'Angle', keys: ['a'] },
    { commandName: 'setRectangleRoiTool', label: 'Rectangle', keys: ['u'] },
    { commandName: 'setEllipticalRoiTool', label: 'Ellipse', keys: ['e'] },
    { commandName: 'setStackScrollTool', label: 'Stack Scroll', keys: ['s'] },
    { commandName: 'toggleOneUp', label: 'Toggle One Up', keys: ['alt+1'] },
    { commandName: 'windowLevelPreset1', label: 'W/L Preset 1', keys: ['1'] },
    { commandName: 'windowLevelPreset2', label: 'W/L Preset 2', keys: ['2'] },
    { commandName: 'windowLevelPreset3', label: 'W/L Preset 3', keys: ['3'] },
    { commandName: 'windowLevelPreset4', label: 'W/L Preset 4', keys: ['4'] },
    { commandName: 'windowLevelPreset5', label: 'W/L Preset 5', keys: ['5'] },
    { commandName: 'windowLevelPreset6', label: 'W/L Preset 6', keys: ['6'] },
  ],
};
