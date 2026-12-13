import {defineConfig} from '@playwright/test'
export default defineConfig({testMatch:'**/*.spec.ts',use:{baseURL:'http://localhost:4173'},webServer:{command:'npx serve out -l 4173',port:4173},projects:[{name:'desktop'},{name:'mobile',use:{viewport:{width:375,height:810}}}]})
