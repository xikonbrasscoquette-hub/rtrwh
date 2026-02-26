package com.rtrwh.backend.service;

import org.springframework.stereotype.Service;
import java.net.URL;
import java.net.HttpURLConnection;
import java.io.BufferedReader;
import java.io.InputStreamReader;
@Service
public class WeatherService {

    public double getRainfall(double lat, double lon) {

        try {
            String urlStr =
              "https://archive-api.open-meteo.com/v1/archive"
              + "?latitude=" + lat
              + "&longitude=" + lon
              + "&start_date=2024-01-01"
              + "&end_date=2024-12-31"
              + "&daily=rain_sum";

            URL url = new URL(urlStr);
            HttpURLConnection con = (HttpURLConnection) url.openConnection();
            con.setRequestProperty("User-Agent", "RTRWH-App");

            BufferedReader br =
                new BufferedReader(new InputStreamReader(con.getInputStream()));

            String json = "";
            String line;

            while ((line = br.readLine()) != null)
                json += line;

            br.close();

            if (json.contains("rain_sum")) {
                String arr =
                    json.split("rain_sum\":\\[")[1]
                        .split("\\]")[0];

                String[] nums = arr.split(",");

                double sum = 0;
                for (String n : nums)
                    sum += Double.parseDouble(n);

                return sum; // yearly rainfall mm
            }

        } catch(Exception e){
            e.printStackTrace();
        }

        return 2400; // Mumbai fallback
    }
}