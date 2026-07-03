#!/bin/bash
(cd container && npm start) &
(cd cart && npm start) &
(cd productlist && npm start) &
(cd payment && npm start) &
wait