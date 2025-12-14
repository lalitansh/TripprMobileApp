import React, {Component} from 'react';
import {build, environment} from '../appConfiguration';

const methodType = {
  get: 'GET',
  post: 'POST',
  put: 'PUT',
  delete: 'DELETE',
};

const responseCode = {
  success: 200,
  sessionExpire: 401,
  pageNotFound: 404,
  subscriptionExpire: 650,
};

const domain = {
  dev: 'https://www.trippr.co.in/api/',
  qa: 'https://www.trippr.co.in/api/',
  production: 'https://www.trippr.co.in/api/',
};

// const baseUrl = {
//   dev: domain.dev + '/api/',
//   production: domain.production + '/api/',
// };

const apiVersion = {
  v1: 'v1',
  v2: 'v2',
};

const activeBaseURL = domain.dev;
const olaApi = {
  places: 'https://api.olamaps.io/places/v1/',
  routing: 'https://api.olamaps.io/routing/v1/',
};

const url = {
  posts: 'posts',
  postDetails: 'posts/',
  dashboard: 'dashboard',
  import: 'import',
  getNewsDetail: 'getNewsDetail',
  getNews: 'getNews',
  virginLocation: 'getVirginTradeLocation',
  virginCategory: 'getVirginCategory',
  materialPrice: 'getVirginMaterialPrice',
  getRecycleCategory: 'getRecycleCategory',
  getRecyclePrice: 'getRecyclePrice',
  showProperties: 'properties/leads',
  showVehicles: 'vehicles/leads',
  getCities: 'cities',
  // login: apiVersion.v1 + '/users/signin',
  // logout: apiVersion.v1 + '/users/logout',
  // signup: apiVersion.v1 + '/users/signup',
  // inspection: apiVersion.v1 + '/users/inspection',
  // updateInspection: apiVersion.v1 + '/users/updateInspection',
  // uploadImages: apiVersion.v1 + '/users/inspectionImage',
  // forgotpassword: apiVersion.v1 + '/users/forgotpassword',
  // allInspection: apiVersion.v1 + '/users/inspections',
  // adminSettings: apiVersion.v1 + '/admin-settings',
  // getNofications: apiVersion.v1 + '/users/notification',
  // addDamage: apiVersion.v1 + '/users/inspection/postDamage',
  // updateDamage: apiVersion.v1 + '/users/inspection/updateDamage',
  // deleteDamage: apiVersion.v1 + '/users/inspection/deleteDamage',
  // getDamages: apiVersion.v1 + '/users/inspection/damage',
  // addInspectionImage: apiVersion.v1 + '/users/inspection/postImage',
  // updateInspectionImage: apiVersion.v1 + '/users/inspection/updateImage',
  // deleteInspectionImage: apiVersion.v1 + '/users/inspection/deleteImage', //Post	"{""inspectionImageId"" : ""1""}"
  // getInspectionImage: apiVersion.v1 + '/users/inspection/image', //inspectionId type - GET
  // versionCheck: apiVersion.v1 + '/version-check',
};

const extraURL = {
  termsCondition: domain.production + '/user/termAndConditions',
  privacyPolicy: domain.production + '/user/privacyAndPolicy',
  faq: domain.production + '/user/faq',
  defaultProfile: domain.production + '/images/default-user.jpeg',
};

const googleMapApiKey = 'WOEo8zJ6JeV60C23Lf6tr3Tow5nCSoOI6izkx25d';

export {url, responseCode, methodType, extraURL, activeBaseURL, googleMapApiKey, olaApi};
