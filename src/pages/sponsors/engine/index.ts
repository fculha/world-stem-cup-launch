/* Sponsors module engine: the approved Sponsors pages (5218), loaded in the order of the approved page (public.html).
   pages-apply.js is not included: its routes (/sponsors/become, /sponsors/apply) are replaced by pages-become, as on 5218.
   Importing this file defines window.WSC and its routes; nothing is shown until SponsorsModule mounts the shell. */
import './core';
import './data';
import './model';
import './map';
import './pages-public';
import './pages-sponsors';
import './pages-v11';
import './dialling-codes';
import './pages-become';
import './shell';

export {};
