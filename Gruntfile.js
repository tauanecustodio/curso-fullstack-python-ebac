const { watch } = require("fs");

module.exports = function(grunt) {
    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-watch');

    grunt.initConfig({
        uglify: {
            my_target: {
              files: {
                'dist/app.min.js': ['src/index.js']
              }
            }
        },
        less: {
            development: {
                options: {
                    paths: ['src/less']
                },
                files: {
                    'dist/main.css': 'src/main.less'
                }
            }
        },
        watch: {
            scripts: {
                files: ['src/*.js'],
                tasks: ['uglify'],
                options: {
                    spawn: false
                }
            },
            styles: {
                files: ['src/*.less'],
                tasks: ['less'],
                options: {
                    spawn: false
                }
            }
        }
    });

    grunt.registerTask('default', ['uglify', 'less', 'watch']);
}