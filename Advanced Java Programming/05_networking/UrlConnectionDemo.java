import java.net.URL;

import java.net.*;
import java.util.*;
public class UrlConnectionDemo {
    public static void main(String[] args) throws Exception{
        URL url = new URL("https://www.youtube.com/watch?v=yDbg3SGQ2DQ");
        URLConnection urlcon = url.openConnection();
        long d = urlcon.getDate();
        if(d == 0) {
            System.out.println("No Date Information");
        }
        else {
            System.out.println("Date : "+new Date(d));
        }
        System.out.println("Content type : "+urlcon.getContentType());

        int len = urlcon.getContentLength();

        if(len == -1) {
            System.out.println("Content Length Unavailable..");
        }
        else {
            System.out.println("Content Length : "+len);
        }
    }
}
