import { Controller, Get } from "@midwayjs/core";


@Controller('/')

export class WeatherController {
 
    @Get('/weather')
    async getWeather() {
        return '天气晴朗，适合出行！';
    }
}