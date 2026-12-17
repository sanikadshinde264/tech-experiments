import java.awt.*;
import java.applet.*;
import java.awt.GridBagConstraints;
import java.awt.GridBagLayout;

public class GridBagLayoutDemo extends Frame
{
    public static void main(String args[])
    {
        GridBagLayoutDemo  gbag=new GridBagLayoutDemo();
        gbag.setTitle("Grid bag layout Program");
        gbag.setSize(300,300);
        gbag.setVisible(true);
    }

    public GridBagLayoutDemo()
    {
        GridBagLayout grid=new GridBagLayout();
        GridBagConstraints gbc=new GridBagConstraints();
        setLayout(grid);

        GridBagLayout layout=new GridBagLayout();
        this.setLayout(layout);

        gbc.fill=GridBagConstraints.HORIZONTAL;
        gbc.gridx=0;
        gbc.gridy=0;

        this.add(new Button("Button one"),gbc);

        gbc.gridx=1;
        gbc.gridy=0;

        this.add(new Button("Button two"),gbc);

        gbc.fill=GridBagConstraints.HORIZONTAL;
        gbc.ipady=20;
        gbc.gridx=0;
        gbc.gridy=1;
        this.add(new Button("Button three"),gbc);
        gbc.gridx=1;
        gbc.gridy=1;

        this.add(new Button("Button four"),gbc);

        gbc.gridx=0;
        gbc.gridy=2;

        gbc.fill=GridBagConstraints.HORIZONTAL;
        gbc.gridwidth=2;
        this.add(new Button("Button five"),gbc);
    }
}
